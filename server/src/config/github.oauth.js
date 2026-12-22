
import crypto from "node:crypto";

const GITHUB_AUTHORIZE_URL =
  "https://github.com/login/oauth/authorize";

const GITHUB_TOKEN_URL =
  "https://github.com/login/oauth/access_token";

export const getGitHubOAuthCredentials = () => {
  const clientId = process.env.GITHUB_CLIENT_ID;
  const clientSecret = process.env.GITHUB_CLIENT_SECRET;
  const callbackUrl = process.env.GITHUB_CALLBACK_URL;

  if (!clientId || !clientSecret || !callbackUrl) {
    throw new Error("GitHub OAuth credentials are not configured");
  }

  return { clientId, clientSecret, callbackUrl };
};

export const generateGitHubState = () =>
  crypto.randomBytes(32).toString("hex");

export const generateGitHubCodeVerifier = () =>
  crypto.randomBytes(32).toString("base64url");

export const generateGitHubCodeChallenge = (verifier) =>
  crypto.createHash("sha256").update(verifier).digest("base64url");

export const buildGitHubAuthorizationUrl = (state, codeChallenge) => {
  const { clientId, callbackUrl } = getGitHubOAuthCredentials();

  const url = new URL(GITHUB_AUTHORIZE_URL);

  url.searchParams.set("client_id", clientId);
  url.searchParams.set("redirect_uri", callbackUrl);
  url.searchParams.set("scope", "read:user user:email");
  url.searchParams.set("state", state);
  url.searchParams.set("code_challenge", codeChallenge);
  url.searchParams.set("code_challenge_method", "S256");

  return url;
};

export const exchangeGitHubCode = async (code, codeVerifier) => {
  const { clientId, clientSecret, callbackUrl } =
    getGitHubOAuthCredentials();

  const response = await fetch(GITHUB_TOKEN_URL, {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      client_id: clientId,
      client_secret: clientSecret,
      code,
      redirect_uri: callbackUrl,
      code_verifier: codeVerifier,
    }),
  });

  if (!response.ok) {
    throw new Error("GitHub token exchange failed");
  }

  const data = await response.json();

  if (data.error || !data.access_token) {
    throw new Error("Unable to obtain GitHub access token");
  }

  return data.access_token;
};
