import { Router } from "express";

import { authenticate } from "../middleware/auth.middleware.js";
import { validate } from "../middleware/validate.middleware.js";

import {
  createEndpointSchema,
  updateEndpointSchema,
} from "../validators/endpoint.validator.js";

import {
  createEndpointController,
  getEndpointsController,
  getEndpointByIdController,
  updateEndpointController,
  deleteEndpointController,
} from "../controllers/endpoint.controller.js";

const router = Router();

// All endpoint management routes require authentication
router.use(authenticate);

// Create endpoint
router.post("/", validate(createEndpointSchema), createEndpointController);

// Get all endpoints
router.get("/", getEndpointsController);

// Get a single endpoint
router.get("/:id", getEndpointByIdController);

// Update endpoint
router.patch("/:id", validate(updateEndpointSchema), updateEndpointController);

// Delete endpoint
router.delete("/:id", deleteEndpointController);

export default router;
