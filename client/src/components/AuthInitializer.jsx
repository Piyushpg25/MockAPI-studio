
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { useLocation } from "react-router-dom";
import api from "../services/api";
import {
  setCredentials,
  setAuthError,
  setAuthLoading,
  clearAuth,
} from "../store/authSlice";

let initializationPromise = null;

const initializeAuth = (dispatch) => {
  if (initializationPromise) {
    return initializationPromise;
  }

  initializationPromise = (async () => {
    try {
      const refreshResponse = await api.post("/api/auth/refresh");

      const accessToken = refreshResponse.data?.data?.accessToken;

      if (!accessToken) {
        throw new Error("Access token was not received");
      }

      const userResponse = await api.get("/api/auth/me", {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      });

      const user = userResponse.data?.data?.user;

      if (!user) {
        throw new Error("User details were not received");
      }

      dispatch(setCredentials({ user, accessToken }));
    } catch (error) {
      if (error.response?.status === 401) {
        dispatch(clearAuth());
      } else {
        console.error("Session restoration failed:", error);
        dispatch(setAuthError("Unable to restore session"));
        dispatch(setAuthLoading(false));
      }
    }
  })();

  return initializationPromise;
};

export const AuthInitializer = () => {
  const dispatch = useDispatch();
  const location = useLocation();

  useEffect(() => {
    // OAuth callback handles its own refresh request.
    if (location.pathname === "/auth/callback") {
      return;
    }

    initializeAuth(dispatch);
  }, [dispatch, location.pathname]);

  return null;
};
