
import express from "express";
import cors from "cors";
import morgan from "morgan";

import healthRoutes from "./routes/health.routes.js";
import userRoutes from "./routes/user.routes.js";
import { errorHandler } from "./middleware/error.middleware.js";

const app = express();

// Middleware
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
  })
);

app.use(express.json({ limit: "100kb" }));
app.use(express.urlencoded({ extended: true, limit: "100kb" }));

app.use(morgan("dev"));

// Root route
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Welcome to MockAPI Studio API",
  });
});

// API routes
app.use("/api/health", healthRoutes);
app.use("/api/users", userRoutes);

// Error handler must be last
app.use(errorHandler);

export default app;
