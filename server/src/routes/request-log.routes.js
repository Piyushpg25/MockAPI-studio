import { Router } from "express";

import { authenticate } from "../middleware/auth.middleware.js";
import { validateQuery } from "../middleware/validate.middleware.js";

import { requestLogQuerySchema } from "../validators/request-log.validator.js";

import {
  getRequestLogsController,
  getRequestAnalyticsController,
} from "../controllers/request-log.controller.js";

const router = Router();

// All analytics routes require authentication
router.use(authenticate);

// Get paginated request logs
router.get(
  "/logs",
  validateQuery(requestLogQuerySchema),
  getRequestLogsController,
);

// Get request analytics summary
router.get("/summary", getRequestAnalyticsController);

export default router;