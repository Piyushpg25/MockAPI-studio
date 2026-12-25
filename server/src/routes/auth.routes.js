import { Router } from "express";

import {
  login,
  refresh,
  logout,
  getMe,
} from "../controllers/auth.controller.js";

import {
  startGoogleLogin,
  googleCallback,
} from "../controllers/google.controller.js";

import {
  startGithubLogin,
  githubCallback,
} from "../controllers/github.controller.js";

import { authenticate } from "../middleware/auth.middleware.js";
import { validate } from "../middleware/validate.middleware.js";
import { loginSchema } from "../validators/auth.validator.js";

const router = Router();

// Email and password authentication
router.post("/login", validate(loginSchema), login);
router.post("/refresh", refresh);
router.post("/logout", logout);
router.get("/me", authenticate, getMe);

// Google OAuth authentication
router.get("/google", startGoogleLogin);
router.get("/google/callback", googleCallback);

// GitHub OAuth authentication
router.get("/github", startGithubLogin);
router.get("/github/callback", githubCallback);

export default router;
