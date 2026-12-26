
import { getMockEndpointBySlug } from "../services/mock.service.js";
import { createRequestLog } from "../services/request-log.service.js";

// Helper function to simulate response delay
const delayResponse = (milliseconds) => {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
};

// Record request details after the HTTP response finishes
const trackRequest = (req, res, endpoint, startTime) => {
  res.once("finish", () => {
    const responseTimeMs = Math.round(
      Number(process.hrtime.bigint() - startTime) / 1_000_000,
    );

    createRequestLog({
      method: req.method,
      path: req.originalUrl,
      statusCode: res.statusCode,
      responseTimeMs,
      endpointId: endpoint.id,
    }).catch((error) => {
      console.error("Failed to save request log:", error);
    });
  });
};

export const handleMockRequest = async (req, res, next) => {
  const startTime = process.hrtime.bigint();

  try {
    const endpoint = await getMockEndpointBySlug(req.params.slug);

    if (!endpoint) {
      return res.status(404).json({
        success: false,
        message: "Mock endpoint not found",
      });
    }

    // Track requests once the endpoint is identified
    trackRequest(req, res, endpoint, startTime);

    if (!endpoint.isActive) {
      return res.status(404).json({
        success: false,
        message: "This mock endpoint is currently unavailable",
      });
    }

    if (req.method !== endpoint.method) {
      res.set("Allow", endpoint.method);

      return res.status(405).json({
        success: false,
        message: `Method ${req.method} is not allowed for this endpoint`,
        allowedMethod: endpoint.method,
      });
    }

    if (endpoint.responseHeaders) {
      res.set(endpoint.responseHeaders);
    }

    if (endpoint.responseDelayMs > 0) {
      await delayResponse(endpoint.responseDelayMs);
    }

    const shouldSimulateError =
      Math.random() * 100 < endpoint.errorRate;

    if (shouldSimulateError) {
      const errorBody = endpoint.errorResponseBody ?? {
        success: false,
        message: "Simulated mock API error",
      };

      return res.status(endpoint.errorStatusCode).json(errorBody);
    }

    if ([204, 205, 304].includes(endpoint.statusCode)) {
      return res.status(endpoint.statusCode).end();
    }

    return res.status(endpoint.statusCode).json(endpoint.responseBody);
  } catch (error) {
    next(error);
  }
};
