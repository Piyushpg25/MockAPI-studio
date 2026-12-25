import { getMockEndpointBySlug } from "../services/mock.service.js";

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

    if (!endpoint.isActive) {
      return res.status(404).json({
        success: false,
        message: "This mock endpoint is currently unavailable",
      });
    }

    // Check whether the requested HTTP method matches.
    if (req.method !== endpoint.method) {
      res.set("Allow", endpoint.method);

      return res.status(405).json({
        success: false,
        message: `Method ${req.method} is not allowed for this endpoint`,
        allowedMethod: endpoint.method,
      });
    }

    // Return the configured mock response.
    if ([204, 205, 304].includes(endpoint.statusCode)) {
      return res.status(endpoint.statusCode).end();
    }

    return res.status(endpoint.statusCode).json(endpoint.responseBody);
  } catch (error) {
    next(error);
  }
};
