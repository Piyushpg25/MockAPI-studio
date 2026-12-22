
import { useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { clearAuth } from "../store/authSlice";
import api from "../services/api";

export const Home = () => {
  const dispatch = useDispatch();

  const appName = useSelector((state) => state.app.appName);
  const { user, isAuthenticated } = useSelector((state) => state.auth);

  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [logoutError, setLogoutError] = useState("");

  const handleGoogleLogin = () => {
    window.location.href = `${
      import.meta.env.VITE_API_BASE_URL
    }/api/auth/google`;
  };

  const handleGitHubLogin = () => {
    window.location.href = `${
      import.meta.env.VITE_API_BASE_URL
    }/api/auth/github`;
  };

  const handleLogout = async () => {
    try {
      setIsLoggingOut(true);
      setLogoutError("");

      await api.post("/api/auth/logout");

      dispatch(clearAuth());
    } catch (error) {
      console.error("Logout failed:", error);
      setLogoutError(
        error.response?.data?.message || "Unable to logout. Please try again."
      );
    } finally {
      setIsLoggingOut(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 px-6">
      <div className="w-full max-w-xl text-center">
        <span className="inline-block rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-sm text-blue-400">
          Developer Tools SaaS
        </span>

        <h1 className="mt-5 text-4xl font-bold text-white sm:text-5xl">
          {appName}
        </h1>

        <p className="mt-4 text-slate-400">
          Create, configure, test and share custom mock REST APIs.
        </p>

        {isAuthenticated && user ? (
          <div className="mt-8 rounded-xl border border-slate-700 bg-slate-900 p-6">
            <h2 className="text-xl font-semibold text-white">
              Welcome, {user.name}!
            </h2>

            <p className="mt-2 text-sm text-slate-400">
              {user.email}
            </p>

            <p className="mt-4 text-sm text-green-400">
              You are successfully logged in.
            </p>

            {logoutError && (
              <p className="mt-4 text-sm text-red-400">
                {logoutError}
              </p>
            )}

            <button
              onClick={handleLogout}
              disabled={isLoggingOut}
              className="mt-6 w-full rounded-lg bg-red-600 px-6 py-3 font-medium text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isLoggingOut ? "Logging out..." : "Logout"}
            </button>
          </div>
        ) : (
          <div className="mt-8 flex flex-col gap-3">
            <button
              onClick={handleGoogleLogin}
              className="flex w-full items-center justify-center gap-3 rounded-lg bg-white px-6 py-3 font-medium text-slate-900 transition hover:bg-slate-200"
            >
              <span className="text-lg font-bold text-blue-600">G</span>
              Continue with Google
            </button>

            <button
              onClick={handleGitHubLogin}
              className="flex w-full items-center justify-center gap-3 rounded-lg border border-slate-700 bg-slate-900 px-6 py-3 font-medium text-white transition hover:bg-slate-800"
            >
              <span className="text-lg">GitHub</span>
              Continue with GitHub
            </button>
          </div>
        )}

        <Link
          to="/health"
          className="mt-6 inline-block rounded-lg bg-blue-600 px-6 py-3 font-medium text-white transition hover:bg-blue-700"
        >
          Test Backend Connection
        </Link>
      </div>
    </main>
  );
};
