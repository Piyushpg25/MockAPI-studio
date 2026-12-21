import jwt from "jsonwebtoken";

const getAccessTokenSecret = () => {
  const secret = process.env.ACCESS_TOKEN_SECRET;

  if (!secret || secret.length < 64) {
    throw new Error(
      "ACCESS_TOKEN_SECRET must be configured with a strong secret",
    );
  }

  return secret;
};

export const generateAccessToken = (userId) => {
  return jwt.sign({}, getAccessTokenSecret(), {
    algorithm: "HS256",
    subject: userId,
    expiresIn: process.env.ACCESS_TOKEN_EXPIRES_IN || "15m",
    issuer: "mockapi-studio",
    audience: "mockapi-studio-client",
  });
};

export const verifyAccessToken = (token) => {
  return jwt.verify(token, getAccessTokenSecret(), {
    algorithms: ["HS256"],
    issuer: "mockapi-studio",
    audience: "mockapi-studio-client",
  });
};
