import { Router } from "express";
import { registerUser } from "../controllers/user.controller.js";
import { validate } from "../middleware/validate.middleware.js";
import { createUserSchema } from "../validators/user.validator.js";

const router = Router();

router.post("/", validate(createUserSchema), registerUser);

export default router;
