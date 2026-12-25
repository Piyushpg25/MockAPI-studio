import bcrypt from "bcrypt";
import crypto from "node:crypto";

import { prisma } from "../config/prisma.js";
import { generateAccessToken } from "../utils/jwt.js";

const REFRESH_TOKEN_DAYS = 7;

const hashRefreshToken = (token) => {
  return crypto.createHash("sha256").update(token).digest("hex");
};

const createRefreshToken = () => {
  return crypto.randomBytes(64).toString("hex");
};

const getRefreshTokenExpiry = () => {
  return new Date(Date.now() + REFRESH_TOKEN_DAYS * 24 * 60 * 60 * 1000);
};

export const loginUser = async ({ email, password }) => {
  // Find user by email
  const user = await prisma.user.findUnique({
    where: { email },
  });

  //   Use a generic error to avoid revealing whether an email exists
  if (!user || !user.passwordHash) {
    const error = new Error("Invalid email or password");
    error.statusCode = 401;
    throw error;
  }

  //   Verify password
  const isPasswordValid = await bcrypt.compare(password, user.passwordHash);

  if (!isPasswordValid) {
    const error = new Error("Invalid email or password");
    error.statusCode = 401;
    throw error;
  }

  //   Generate a cryptographically random refresh token
  const refreshToken = createRefreshToken();

  //   Store only its SHA-256 hash in the database
  const tokenHash = hashRefreshToken(refreshToken);

  const expiresAt = getRefreshTokenExpiry();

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

export const refreshUserSession = async (refreshToken) => {
  if (!refreshToken) {
    const error = new Error("Refresh token is required");
    error.statusCode = 401;
    throw error;
  }

  const tokenHash = hashRefreshToken(refreshToken);
  const now = new Date();

  const session = await prisma.refreshSession.findUnique({
    where: { tokenHash },
    include: { user: true },
  });

  if (!session || session.revokedAt || session.expiresAt <= now) {
    const error = new Error("Invalid or expired refresh token");
    error.statusCode = 401;
    throw error;
  }

  const newRefreshToken = createRefreshToken();
  const newTokenHash = hashRefreshToken(newRefreshToken);
  const newExpiresAt = getRefreshTokenExpiry();

  const newSession = await prisma.$transaction(async (tx) => {
    // Revoke the old session only if it still active.
    const revoked = await tx.refreshSession.updateMany({
      where: {
        id: session.id,
        revokedAt: null,
        expiresAt: { gt: now },
      },
      data: {
        revokedAt: now,
      },
    });

    if (revoked.count !== 1) {
      const error = new Error("Refresh token has already been used");
      error.statusCode = 401;
      throw error;
    }

    return tx.refreshSession.create({
      data: {
        tokenHash: newTokenHash,
        userId: session.userId,
        expiresAt: newExpiresAt,
      },
    });
  });

  return {
    accessToken: generateAccessToken(session.userId),
    refreshToken: newRefreshToken,
    refreshTokenExpiresAt: newSession.expiresAt,
  };
};

export const logoutUser = async (refreshToken) => {
  if (!refreshToken) {
    return;
  }

  const tokenHash = hashRefreshToken(refreshToken);

  await prisma.refreshSession.updateMany({
    where: {
      tokenHash,
      revokedAt: null,
    },
    data: {
      revokedAt: new Date(),
    },
  });
};

export const getCurrentUser = async (userId) => {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: {
      id: true,
      name: true,
      email: true,
      createdAt: true,
    },
  });

  if (!user) {
    const error = new Error("User account not found");
    error.statusCode = 401;
    throw error;
  }

  return user;
};
