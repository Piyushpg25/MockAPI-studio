import { Router } from "express";
import { handleMockRequest } from "../controllers/mock.controller.js";

const router = Router();

// Public route: authentication is intentionally not required
router.all("/:slug", handleMockRequest);

export default router;
