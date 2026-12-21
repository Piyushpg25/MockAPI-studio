import * as oidc from "openid-client";

import { getGoogleConfig } from "../config/google.oauth.js";
import { authenticateGoogleUser } from "../services/google.service.js";

const GOOGLE_CALLBACK_PATH = "/api/auth/google/callback";

const oauthCookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax",
  path: GOOGLE_CALLBACK_PATH,
  maxAge: 5 * 60 * 1000,
};

const refreshCookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax",
  path: "/api/auth",
};

const clearGoogleCookies = (res) => {
  res.clearCookie("google_state", {
    ...oauthCookieOptions,
    maxAge: undefined,
  });

  res.clearCookie("google_nonce", {
    ...oauthCookieOptions,
    maxAge: undefined,
  });

  res.clearCookie("google_code_verifier", {
    ...oauthCookieOptions,
    maxAge: undefined,
  });
};

export const startGoogleLogin = async (req, res) => {
  const config = await getGoogleConfig();

  const state = oidc.randomState();
  const nonce = oidc.randomNonce();
  const codeVerifier = oidc.randomPKCECodeVerifier();

  const codeChallenge = await oidc.calculatePKCECodeChallenge(codeVerifier);

  res.cookie("google_state", state, oauthCookieOptions);
  res.cookie("google_nonce", nonce, oauthCookieOptions);
  res.cookie("google_code_verifier", codeVerifier, oauthCookieOptions);

  const authorizationUrl = oidc.buildAuthorizationUrl(config, {
    redirect_uri: process.env.GOOGLE_CALLBACK_URL,
    scope: "openid email profile",
    state,
    nonce,
    code_challenge: codeChallenge,
    code_challenge_method: "S256",
  });

  return res.redirect(authorizationUrl.href);
};

export const googleCallback = async (req, res) => {
  const {
    google_state: savedState,
    google_nonce: savedNonce,
    google_code_verifier: codeVerifier,
  } = req.cookies || {};

  if (!savedState || !savedNonce || !codeVerifier) {
    clearGoogleCookies(res);

    return res.status(400).json({
      success: false,
      message: "Google login session expired. Please try again",
    });
  }

  try {
    const config = await getGoogleConfig();

    const currentUrl = new URL(
      req.originalUrl,
      process.env.GOOGLE_CALLBACK_URL,
    );

    const tokens = await oidc.authorizationCodeGrant(config, currentUrl, {
      expectedState: savedState,
      expectedNonce: savedNonce,
      pkceCodeVerifier: codeVerifier,
      idTokenExpected: true,
    });

    const claims = tokens.claims();

    const result = await authenticateGoogleUser(claims);

    res.cookie("mockapi_refresh", result.refreshToken, {
      ...refreshCookieOptions,
      expires: result.refreshTokenExpiresAt,
    });

    clearGoogleCookies(res);

    const clientUrl = process.env.CLIENT_URL || "http://localhost:5173";

    return res.redirect(new URL("/auth/callback", clientUrl).href);
  } catch (error) {
    clearGoogleCookies(res);
    throw error;
  }
};
