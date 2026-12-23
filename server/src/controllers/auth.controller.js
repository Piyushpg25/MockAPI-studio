import {
  loginUser,
  refreshUserSession,
  logoutUser,
  getCurrentUser,
} from "../services/auth.service.js";

const REFRESH_COOKIE_NAME = "mockapi_refresh";

const refreshCookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax",
  path: "/api/auth",
};

const setRefreshCookie = (res, token, expiresAt) => {
  res.cookie(REFRESH_COOKIE_NAME, token, {
    ...refreshCookieOptions,
    expires: expiresAt,
  });
};

const clearRefreshCookie = (res) => {
  res.clearCookie(REFRESH_COOKIE_NAME, refreshCookieOptions);
};

export const login = async (req, res) => {
  const result = await loginUser(req.body);

  setRefreshCookie(res, result.refreshToken, result.refreshTokenExpiresAt);

  return res.status(200).json({
    success: true,
    message: "Login successful",
    data: {
      user: result.user,
      accessToken: result.accessToken,
    },
  });
};

export const refresh = async (req, res) => {
  const result = await refreshUserSession(req.cookies?.[REFRESH_COOKIE_NAME]);

  setRefreshCookie(res, result.refreshToken, result.refreshTokenExpiresAt);

  return res.status(200).json({
    success: true,
    message: "Access token refreshed successfully",
    data: {
      accessToken: result.accessToken,
    },
  });
};

export const logout = async (req, res) => {
  await logoutUser(req.cookies?.[REFRESH_COOKIE_NAME]);

  clearRefreshCookie(res);

  return res.status(200).json({
    success: true,
    message: "Logout successful",
  });
};

export const getMe = async (req, res) => {
  const user = await getCurrentUser(req.user.id);

  return res.status(200).json({
    success: true,
    data: {
      user,
    },
  });
};
