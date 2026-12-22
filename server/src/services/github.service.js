import crypto from "node:crypto";

import { prisma } from "../config/prisma.js";
import { generateAccessToken } from "../utils/jwt.js";

const REFRESH_TOKEN_DAYS = 7;

const getGithubUser = async (accessToken) => {
  const response = await fetch("https://api.github.com/user", {
    headers: {
      Authorization: `Bearer ${accessToken}`,
      Accept: "application/vnd.github+json",
      "X-Github-Api-Version": "2022-11-28",
    },
  });

  if (!response.ok) {
    throw new Error("Unable to retrieve Github profile");
  }

  return response.json();
};

const getGithubVerifiedEmail = async (accessToken) => {
  const response = await fetch("https://api.github.com/user/emails", {
    headers: {
      Authorization: `Bearer ${accessToken}`,
      Accept: "application/vnd.github+json",
      "X-Github-Api-Version": "2022-11-28",
    },
  });

  if (!response.ok) {
    throw new Error("Unable to retrieve Github email");
  }

  const emails = await response.json();

  return emails.find((email) => email.primary && email.verified)?.email;
};

export const authenticateGitHubUser = async (accessToken) => {
  const githubUser = await getGithubUser(accessToken);

  if (!githubUser.id) {
    const error = new Error("Invalid Github account");
    error.statusCode = 401;
    throw error;
  }

  const verifiedEmail = await getGithubVerifiedEmail(accessToken);

  if (!verifiedEmail) {
    const error = new Error(
      "No verified primary email found in your Github account",
    );
    error.statusCode = 401;
    throw error;
  }

  const email = verifiedEmail.toLowerCase();
  const providerAccountId = String(githubUser.id);

  const existingAccount = await prisma.oAuthAccount.findUnique({
    where: {
      provider_providerAccountId: {
        provider: "GITHUB",
        providerAccountId,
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
        name: githubUser.name || githubUser.login,
        email,
        oauthAccounts: {
          create: {
            provider: "GITHUB",
            providerAccountId,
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
        email: user.email
    },
    accessToken: generateAccessToken(user.id),
    refreshToken,
    refreshTokenExpiresAt: expiresAt,
  }
};
