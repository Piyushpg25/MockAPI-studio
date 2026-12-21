import * as oidc from "openid-client";

let googleConfigPromise;

export const getGoogleConfig = () => {
  const clientId = process.env.GOOGLE_CLIENT_ID;
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET;

  if (!clientId || !clientSecret) {
    throw new Error("Google OAuth credentials are not configured");
  }

  if (!googleConfigPromise) {
    googleConfigPromise = oidc.discovery(
      new URL("https://accounts.google.com"),
      clientId,
      clientSecret,
    );
  }

  return googleConfigPromise;
};
