import { prisma } from "../config/prisma.js";

export const getMockEndpointBySlug = async (slug) => {
  return prisma.endpoint.findUnique({
    where: {
      slug,
    },
    select: {
      id: true,
      slug: true,
      method: true,
      responseBody: true,
      statusCode: true,
      isActive: true,

      // Response simulation settings
      responseDelayMs: true,
      responseHeaders: true,
      errorRate: true,
      errorStatusCode: true,
      errorResponseBody: true,
    },
  });
};
