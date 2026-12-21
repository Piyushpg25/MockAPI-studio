
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

export function AuthCallback() {
  const navigate = useNavigate();
  const [message, setMessage] = useState("Completing your sign in...");

  useEffect(() => {
    let isMounted = true;

    const completeLogin = async () => {
      try {
        const response = await api.post("/api/auth/refresh");

        const accessToken = response.data?.data?.accessToken;

        if (!accessToken) {
          throw new Error("Access token was not received");
        }

        // Store the short-lived access token for authenticated requests.
        localStorage.setItem("accessToken", accessToken);

        if (isMounted) {
          setMessage("Login successful. Redirecting...");
          navigate("/", { replace: true });
        }
      } catch (error) {
        console.error("Authentication callback failed:", error);

        if (isMounted) {
          setMessage("Google sign-in failed. Please try again.");
          setTimeout(() => {
            navigate("/", { replace: true });
          }, 2000);
        }
      }
    };

    completeLogin();

    return () => {
      isMounted = false;
    };
  }, [navigate]);

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 px-4">
      <div className="w-full max-w-md rounded-xl border border-slate-800 bg-slate-900 p-8 text-center shadow-xl">
        <div className="mx-auto mb-5 h-10 w-10 animate-spin rounded-full border-4 border-slate-700 border-t-blue-500" />

        <h1 className="text-xl font-semibold text-white">
          Authentication
        </h1>

        <p className="mt-3 text-sm text-slate-400">
          {message}
        </p>
      </div>
    </main>
  );
}
