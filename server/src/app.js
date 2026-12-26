import express from "express";
import cors from "cors";
import morgan from "morgan";
import cookieParser from "cookie-parser";

import healthRoutes from "./routes/health.routes.js";
import userRoutes from "./routes/user.routes.js";
import authRoutes from "./routes/auth.routes.js";
import endpointRoutes from "./routes/endpoint.routes.js";
import mockRoutes from "./routes/mock.routes.js";
import requestLogRoutes from "./routes/request-log.routes.js";

import { errorHandler } from "./middleware/error.middleware.js";
import { authenticate } from "./middleware/auth.middleware.js";

const app = express();

// Middleware
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
  }),
);

app.use(express.json({ limit: "100kb" }));
app.use(express.urlencoded({ extended: true, limit: "100kb" }));
app.use(cookieParser());
app.use(morgan("dev"));

// Root route
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Welcome to MockAPI Studio API",
  });
});

app.get("/api/protected-test", authenticate, (req, res) => {
  res.json({
    success: true,
    message: "You have accessed a protected route!",
    userId: req.user.id,
  });
});

// API routes
app.use("/api/health", healthRoutes);
app.use("/api/users", userRoutes);
app.use("/api/auth", authRoutes);

// Endpoint management routes
app.use("/api/endpoints", endpointRoutes);

// Public mock API routes
app.use("/mock", mockRoutes);

// Analytics routes
app.use("/api/analytics", requestLogRoutes);

// Error handler must be last
app.use(errorHandler);

export default app;
