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
    },
  });
};
