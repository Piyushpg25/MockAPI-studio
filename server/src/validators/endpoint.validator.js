import { z } from "zod";

const responseHeadersSchema = z
  .record(z.string(), z.string())
  .refine(
    (headers) =>
      Object.entries(headers).every(([name, value]) => {
        const normalizedName = name.toLowerCase();

        const isValidName = /^[A-Za-z0-9-]+$/.test(name);

        const restrictedHeaders = [
          "content-length",
          "transfer-encoding",
          "connection",
          "set-cookie",
        ];

        return (
          isValidName &&
          !restrictedHeaders.includes(normalizedName) &&
          !/[\r\n]/.test(value)
        );
      }),
    "Invalid or restricted response headers",
  );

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

  isActive: z.boolean(),

  responseDelayMs: z
    .number()
    .int()
    .min(0, "Response delay cannot be negative")
    .max(30000, "Response delay cannot exceed 30000 milliseconds"),

  responseHeaders: responseHeadersSchema,

  errorRate: z
    .number()
    .int()
    .min(0, "Error rate cannot be less than 0")
    .max(100, "Error rate cannot exceed 100"),

  errorStatusCode: z
    .number()
    .int()
    .min(400, "Error status code must be at least 400")
    .max(599, "Error status code cannot exceed 599"),

  errorResponseBody: z.unknown().optional(),
};

export const createEndpointSchema = z.object({
  ...endpointFields,
  statusCode: endpointFields.statusCode.default(200),
  isActive: endpointFields.isActive.default(true),
  responseDelayMs: endpointFields.responseDelayMs.default(0),
  responseHeaders: endpointFields.responseHeaders.default({}),
  errorRate: endpointFields.errorRate.default(0),
  errorStatusCode: endpointFields.errorStatusCode.default(500),
});

export const updateEndpointSchema = z
  .object(endpointFields)
  .partial()
  .refine(
    (data) => Object.keys(data).length > 0,
    "At least one field must be provided for update",
  );
  