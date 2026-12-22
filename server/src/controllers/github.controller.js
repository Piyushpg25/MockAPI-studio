import {
  generateGitHubState,
  generateGitHubCodeVerifier,
  generateGitHubCodeChallenge,
  buildGitHubAuthorizationUrl,
  exchangeGitHubCode,
} from "../config/github.oauth.js";

import { authenticateGitHubUser } from "../services/github.service.js";

const GITHUB_CALLBACK_PATH = "/api/auth/github/callback";

const oauthCookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax",
  path: GITHUB_CALLBACK_PATH,
  maxAge: 5 * 60 * 1000,
};

const refreshCookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax",
  path: "/api/auth",
};

const clearGithubCookies = (res) => {
  res.clearCookie("github_state", oauthCookieOptions);
  res.clearCookie("github_code_verifier", oauthCookieOptions);
};

export const startGithubLogin = async (req, res) => {
  const state = generateGitHubState();
  const codeVerifier = generateGitHubCodeVerifier();
  const codeChallenge = generateGitHubCodeChallenge(codeVerifier);

  res.cookie("github_state", state, oauthCookieOptions);

  res.cookie("github_code_verifier", codeVerifier, oauthCookieOptions);

  const authorizationUrl = buildGitHubAuthorizationUrl(state, codeChallenge);

  return res.redirect(authorizationUrl.href);
};

export const githubCallback = async (req, res) => {
  const { github_state: savedState, github_code_verifier: codeVerifier } =
    req.cookies || {};

  const { code, state, error } = req.query;

  if (error) {
    clearGithubCookies(res);

    return res.redirect(
      `${process.env.CLIENT_URL || "http://localhost:5173"}/?oauth_error=github_denied`,
    );
  }

  if (!code || !state || !savedState || !codeVerifier || state !== savedState) {
    clearGithubCookies(res);

    const clientUrl = process.env.CLIENT_URL || "http://localhost:5173";

    return res.redirect(`${clientUrl}/?oauth_error=github_invalid_session`);
  }

  try {
    const githubAccessToken = await exchangeGitHubCode(code, codeVerifier);

    const result = await authenticateGitHubUser(githubAccessToken);

    res.cookie("mockapi_refresh", result.refreshToken, {
      ...refreshCookieOptions,
      expires: result.refreshTokenExpiresAt,
    });

    clearGithubCookies(res);

    const clientUrl = process.env.CLIENT_URL || "http://localhost:5173";

    return res.redirect(new URL("/auth/callback", clientUrl).href);
  } catch (error) {
    clearGithubCookies(res);

    throw error;
  }
};
