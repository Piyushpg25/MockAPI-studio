import { prisma } from "../config/prisma.js";

// Create a new endpoint for the authenticated user
export const createEndpoint = async (userId, data) => {
  return prisma.endpoint.create({
    data: {
      ...data,
      userId,
    },
  });
};

// Get all endpoints belonging to the authenticated user
export const getEndpoints = async (userId) => {
  return prisma.endpoint.findMany({
    where: {
      userId,
    },
    orderBy: {
      createdAt: "desc",
    },
  });
};

// Get a single endpoint owned by the authenticated user
export const getEndpointById = async (userId, endpointId) => {
  return prisma.endpoint.findFirst({
    where: {
      id: endpointId,
      userId,
    },
  });
};

// Update an endpoint only if it belongs to the authenticated user
export const updateEndpoint = async (userId, endpointId, data) => {
  return prisma.$transaction(async (tx) => {
    const result = await tx.endpoint.updateMany({
      where: {
        id: endpointId,
        userId,
      },
      data,
    });

    if (result.count === 0) {
      return null;
    }

    return tx.endpoint.findFirst({
      where: {
        id: endpointId,
        userId,
      },
    });
  });
};

// Delete an endpoint only if it belongs to the authenticated user
export const deleteEndpoint = async (userId, endpointId) => {
  const result = await prisma.endpoint.deleteMany({
    where: {
      id: endpointId,
      userId,
    },
  });

  return result.count > 0;
};
