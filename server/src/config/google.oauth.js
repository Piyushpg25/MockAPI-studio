import * as oidc from "openid-client";

let googleConfigPromise;

export const getGoogleConfig = () => {
  const clientId = process.env.GOOGLE_CLIENT_ID;
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET;
  const callbackUrl = process.env.GOOGLE_CALLBACK_URL;

  if (!clientId || !clientSecret || !callbackUrl) {
    throw new Error("Google OAuth credentials are not configured");
  }

  try {
    new URL(callbackUrl);
  } catch {
    throw new Error("Invalid Google OAuth callback URL");
  }

  if (!googleConfigPromise) {
    googleConfigPromise = oidc
      .discovery(
        new URL("https://accounts.google.com"),
        clientId,
        clientSecret,
      )
      .catch((error) => {
        googleConfigPromise = undefined;
        throw error;
      });
  }

  return googleConfigPromise;
};
