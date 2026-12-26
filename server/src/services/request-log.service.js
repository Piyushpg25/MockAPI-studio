
import { prisma } from "../config/prisma.js";

// Save a completed mock API request
export const createRequestLog = async (data) => {
  return prisma.requestLog.create({
    data: {
      method: data.method,
      path: data.path,
      statusCode: data.statusCode,
      responseTimeMs: data.responseTimeMs,
      endpointId: data.endpointId,
    },
  });
};

// Get paginated request logs belonging to an authenticated user
export const getRequestLogs = async (userId, page = 1, limit = 20) => {
  const skip = (page - 1) * limit;

  const where = {
    endpoint: {
      userId,
    },
  };

  const [logs, total] = await prisma.$transaction([
    prisma.requestLog.findMany({
      where,
      orderBy: {
        createdAt: "desc",
      },
      skip,
      take: limit,
    }),

    prisma.requestLog.count({
      where,
    }),
  ]);

  return {
    logs,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  };
};

// Get request analytics belonging to an authenticated user
export const getRequestAnalytics = async (userId) => {
  const where = {
    endpoint: {
      userId,
    },
  };

  const [totalRequests, responseStats, statusBreakdown] =
    await prisma.$transaction([
      prisma.requestLog.count({
        where,
      }),

      prisma.requestLog.aggregate({
        where,
        _avg: {
          responseTimeMs: true,
        },
        _min: {
          responseTimeMs: true,
        },
        _max: {
          responseTimeMs: true,
        },
      }),

      prisma.requestLog.groupBy({
        by: ["statusCode"],
        where,
        _count: {
          _all: true,
        },
        orderBy: {
          statusCode: "asc",
        },
      }),
    ]);

  return {
    totalRequests,
    averageResponseTimeMs: responseStats._avg.responseTimeMs ?? 0,
    minResponseTimeMs: responseStats._min.responseTimeMs ?? 0,
    maxResponseTimeMs: responseStats._max.responseTimeMs ?? 0,
    statusBreakdown: statusBreakdown.map((item) => ({
      statusCode: item.statusCode,
      count: item._count._all,
    })),
  };
};
