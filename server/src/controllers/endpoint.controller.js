
import {
  createEndpoint,
  getEndpoints,
  getEndpointById,
  updateEndpoint,
  deleteEndpoint,
} from "../services/endpoint.service.js";

// Create a new endpoint
export const createEndpointController = async (req, res, next) => {
  try {
    const endpoint = await createEndpoint(req.user.id, req.body);

    return res.status(201).json({
      success: true,
      message: "Endpoint created successfully",
      data: endpoint,
    });
  } catch (error) {
    next(error);
  }
};

// Get all endpoints of the authenticated user
export const getEndpointsController = async (req, res, next) => {
  try {
    const endpoints = await getEndpoints(req.user.id);

    return res.status(200).json({
      success: true,
      data: endpoints,
    });
  } catch (error) {
    next(error);
  }
};

// Get a single endpoint
export const getEndpointByIdController = async (req, res, next) => {
  try {
    const endpoint = await getEndpointById(req.user.id, req.params.id);

    if (!endpoint) {
      return res.status(404).json({
        success: false,
        message: "Endpoint not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: endpoint,
    });
  } catch (error) {
    next(error);
  }
};

// Update an existing endpoint
export const updateEndpointController = async (req, res, next) => {
  try {
    const endpoint = await updateEndpoint(
      req.user.id,
      req.params.id,
      req.body,
    );

    if (!endpoint) {
      return res.status(404).json({
        success: false,
        message: "Endpoint not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Endpoint updated successfully",
      data: endpoint,
    });
  } catch (error) {
    next(error);
  }
};

// Delete an endpoint
export const deleteEndpointController = async (req, res, next) => {
  try {
    const deleted = await deleteEndpoint(req.user.id, req.params.id);

    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: "Endpoint not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Endpoint deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};
