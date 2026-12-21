import { Router } from "express";

import { login, refresh, logout } from "../controllers/auth.controller.js";

import {
  startGoogleLogin,
  googleCallback,
} from "../controllers/google.controller.js";

import { validate } from "../middleware/validate.js";
import { loginSchema } from "../validators/auth.validator.js";

const router = Router();

router.post("/login", validate(loginSchema), login);
router.post("/refresh", refresh);
router.post("/logout", logout);

// Google OAuth
router.get("/google", startGoogleLogin);
router.get("/google/callback", googleCallback);

export default router;
