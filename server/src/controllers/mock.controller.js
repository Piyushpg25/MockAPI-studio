import { getMockEndpointBySlug } from "../services/mock.service.js";

// Helper function to simulate response delay
const delayResponse = (milliseconds) => {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
};

export const handleMockRequest = async (req, res, next) => {
  try {
    // Find endpoint using the public URL slug
    const endpoint = await getMockEndpointBySlug(req.params.slug);

    // Endpoint does not exist
    if (!endpoint) {
      return res.status(404).json({
        success: false,
        message: "Mock endpoint not found",
      });
    }

    // Check whether endpoint is active
    if (!endpoint.isActive) {
      return res.status(404).json({
        success: false,
        message: "This mock endpoint is currently unavailable",
      });
    }

    // Check whether the requested HTTP method matches
    if (req.method !== endpoint.method) {
      res.set("Allow", endpoint.method);

      return res.status(405).json({
        success: false,
        message: `Method ${req.method} is not allowed for this endpoint`,
        allowedMethod: endpoint.method,
      });
    }

    // Apply custom response headers
    if (endpoint.responseHeaders) {
      res.set(endpoint.responseHeaders);
    }

    // Simulate configured response delay
    if (endpoint.responseDelayMs > 0) {
      await delayResponse(endpoint.responseDelayMs);
    }

    // Decide whether to simulate an error
    const shouldSimulateError =
      Math.random() * 100 < endpoint.errorRate;

    if (shouldSimulateError) {
      const errorBody = endpoint.errorResponseBody ?? {
        success: false,
        message: "Simulated mock API error",
      };

      return res.status(endpoint.errorStatusCode).json(errorBody);
    }

    // Return empty response for no-content status codes
    if ([204, 205, 304].includes(endpoint.statusCode)) {
      return res.status(endpoint.statusCode).end();
    }

    // Return the configured mock response
    return res.status(endpoint.statusCode).json(endpoint.responseBody);
  } catch (error) {
    next(error);
  }
};
