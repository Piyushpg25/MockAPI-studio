import {
  getRequestLogs,
  getRequestAnalytics,
} from "../services/request-log.service.js";



// Get paginated request Logs
export const getRequestLogsController = async (req, res, next) => {
  try {
    const userId = req.user.id;

    const page = req.validatedQuery.page;
    const limit = req.validatedQuery.limit;

    const result = await getRequestLogs(userId, page, limit);

    return res.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

// Get request analytics summary
export const getRequestAnalyticsController = async (req, res, next) => {
  try {
    const userId = req.user.id;

    const analytics = await getRequestAnalytics(userId);

    return res.status(200).json({
      success: true,
      data: analytics,
    });
  } catch (error) {
    next(error);
  }
};
