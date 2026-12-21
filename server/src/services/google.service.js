import crypto from "node:crypto";

import { prisma } from "../config/prisma.js";
import { generateAccessToken } from "../utils/jwt.js";

const REFRESH_TOKEN_DAYS = 7;

export const authenticateGoogleUser = async (claims) => {
  if (!claims?.sub || !claims?.email || claims.email_verified !== true) {
    const error = new Error("Google account email is not verified");
    error.statusCode = 401;
    throw error;
  }

  const email = claims.email.toLowerCase();

  const existingAccount = await prisma.oAuthAccount.findUnique({
    where: {
      provider_providerAccountId: {
        provider: "GOOGLE",
        providerAccountId: claims.sub,
      },
    },
    include: {
      user: true,
    },
  });

  let user;

  if (existingAccount) {
    user = existingAccount.user;
  } else {
    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      const error = new Error(
        "An account with this email already exists. Sign in using your existing method.",
      );
      error.statusCode = 409;
      throw error;
    }

    user = await prisma.user.create({
      data: {
        name: claims.name || email.split("@")[0],
        email,
        oauthAccounts: {
          create: {
            provider: "GOOGLE",
            providerAccountId: claims.sub,
          },
        },
      },
    });
  }

  const refreshToken = crypto.randomBytes(64).toString("hex");

  const tokenHash = crypto
    .createHash("sha256")
    .update(refreshToken)
    .digest("hex");

  const expiresAt = new Date(
    Date.now() + REFRESH_TOKEN_DAYS * 24 * 60 * 60 * 1000,
  );

  await prisma.refreshSession.create({
    data: {
      tokenHash,
      userId: user.id,
      expiresAt,
    },
  });

  return {
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
    },
    accessToken: generateAccessToken(user.id),
    refreshToken,
    refreshTokenExpiresAt: expiresAt,
  };
};
