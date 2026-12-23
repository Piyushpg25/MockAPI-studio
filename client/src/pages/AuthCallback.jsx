import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import api from "../services/api";
import { setCredentials } from "../store/authSlice";

export function AuthCallback() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const hasStarted = useRef(false);
  const [message, setMessage] = useState("Completing your sign in...");

  useEffect(() => {
    // Prevent duplicate refresh requests in React Strict Mode.
    if (hasStarted.current) return;

    hasStarted.current = true;

    const completeLogin = async () => {
      try {
        // Step 1: Get a new access token using the refresh cookie
        const refreshResponse = await api.post("/api/auth/refresh");

        const accessToken = refreshResponse.data?.data?.accessToken;

        if (!accessToken) {
          throw new Error("Access token was not received");
        }

        // Step 2: Fetch the Logged-in user's details
        const userResponse = await api.get("/api/auth/me", {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        });

        const user = userResponse.data?.data?.user;

        if (!user) {
          throw new Error("User details were not received");
        }

        // Step 3: Save user and access token in Redux.
        dispatch(
          setCredentials({
            user,
            accessToken,
          }),
        );

        // console.log("Redux authentication saved:", {
        //   user,
        //   isAuthenticated: true,
        // });

        setMessage("Login successful. Redirecting...");
        navigate("/dashboard", { replace: true });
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
