
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

export function AuthCallback() {
  const navigate = useNavigate();
  const hasStarted = useRef(false);
  const [message, setMessage] = useState("Completing your sign in...");

  useEffect(() => {
    // Prevent duplicate refresh requests in React Strict Mode.
    if (hasStarted.current) return;

    hasStarted.current = true;

    const completeLogin = async () => {
      try {
        const response = await api.post("/api/auth/refresh");

        const accessToken = response.data?.data?.accessToken;

        if (!accessToken) {
          throw new Error("Access token was not received");
        }

        localStorage.setItem("accessToken", accessToken);

        setMessage("Login successful. Redirecting...");
        navigate("/", { replace: true });
      } catch (error) {
        console.error("Authentication callback failed:", error);

        setMessage("Sign-in failed. Please try again.");

        setTimeout(() => {
          navigate("/", { replace: true });
        }, 2000);
      }
    };

    completeLogin();
  }, [navigate]);

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 px-6">
      <div className="text-center">
        <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-blue-500 border-t-transparent" />

        <p className="text-slate-300">{message}</p>
      </div>
    </main>
  );
}
