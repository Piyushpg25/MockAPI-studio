import { z } from "zod";

const endpointFields = {
  name: z
    .string()
    .trim()
    .min(2, "Endpoint name must contain at least 2 characters")
    .max(50, "Endpoint name cannot exceed 50 characters"),

  slug: z
    .string()
    .trim()
    .toLowerCase()
    .min(1, "Endpoint slug is required")
    .max(50, "Endpoint slug cannot exceed 50 characters")
    .regex(
      /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
      "Slug can contain lowercase letters, numbers, and hyphens only",
    ),

  method: z.enum(["GET", "POST", "PUT", "PATCH", "DELETE"]),

  responseBody: z
    .unknown()
    .refine((value) => value !== undefined, "Response body is required"),

  statusCode: z
    .number()
    .int()
    .min(200, "Status code must be at least 200")
    .max(599, "Status code cannot exceed 599"),
};

export const createEndpointSchema = z.object({
  ...endpointFields,
  statusCode: endpointFields.statusCode.default(200),
});

export const updateEndpointSchema = z
  .object({
    ...endpointFields,
    isActive: z.boolean(),
  })
  .partial()
  .refine(
    (data) => Object.keys(data).length > 0,
    "At least one field must be provided for update",
  );
