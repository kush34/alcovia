import { Request, Response, NextFunction } from "express";
import { ZodError } from "zod";
import { createSessionSchema, getSessionByIdSchema, getStudentAchievementsSchema, getStudentByIdSchema, getStudentSessionsSchema, getStudentStatsSchema } from "../validators/student.validator";
import { createSessionService, getSessionByIdService, getStudentAchievementsService, getStudentByIdService, getStudentSessionsService, getStudentStatsService } from "../service/student.service";
import APIResponse from "../utils/APIResponse";
import ApiError from "../utils/ApiError";

const formatZodError = (error: ZodError) =>
  error.issues
    .map((issue) => {
      const field = issue.path.join(".") || "request";
      return `${field}: ${issue.message}`;
    })
    .join("; ");

const sendValidationError = (res: Response, error: ZodError) => {
  return APIResponse.error(res, {
    statusCode: 400,
    error: formatZodError(error),
    code: "BAD_REQUEST",
  });
};

const sendApiError = (res: Response, error: ApiError) => {
  return APIResponse.error(res, {
    statusCode: error.statusCode,
    error: error.message,
    code: error.code,
  });
};

export const getStudentById = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = getStudentByIdSchema.parse({
      params: req.params,
    }).params;

    const student = await getStudentByIdService(id);

    if (!student) {
      return APIResponse.error(res, {
        statusCode: 404,
        message: "Student not found",
      });
    }

    return APIResponse.success(res, {
      statusCode: 200,
      message: "Student fetched successfully",
      data: student,
    });
  } catch (error) {
    if (error instanceof ZodError) {
      return sendValidationError(res, error);
    }
    if (error instanceof ApiError) {
      return sendApiError(res, error);
    }
    next(error);
  }
};



export const getSessionById = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id, sessionId } = getSessionByIdSchema.parse({
      params: req.params,
    }).params;

    const session = await getSessionByIdService(id, sessionId);

    if (!session) {
      return APIResponse.error(res, {
        statusCode: 404,
        message: "Session not found",
      });
    }

    return APIResponse.success(res, {
      statusCode: 200,
      message: "Session fetched successfully",
      data: session,
    });
  } catch (error) {
    if (error instanceof ZodError) {
      return sendValidationError(res, error);
    }
    if (error instanceof ApiError) {
      return sendApiError(res, error);
    }
    next(error);
  }
};

export const getStudentSessions = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const {
      params: { id },
      query,
    } = getStudentSessionsSchema.parse({
      params: req.params,
      query: req.query,
    });

    const sessions = await getStudentSessionsService({
      studentId: id,
      limit: query.limit,
      cursor: query.cursor,
      filter: query.filter,
    });

    return APIResponse.success(res, {
      message: "Sessions fetched successfully",
      data: sessions,
    });
  } catch (error) {
    if (error instanceof ZodError) {
      return sendValidationError(res, error);
    }
    if (error instanceof ApiError) {
      return sendApiError(res, error);
    }
    next(error);
  }
};


export const getStudentAchievements = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = getStudentAchievementsSchema.parse({
      params: req.params,
    }).params;

    const achievements = await getStudentAchievementsService(id);

    if (!achievements) {
      return APIResponse.error(res, {
        statusCode: 404,
        message: "Student not found",
      });
    }

    return APIResponse.success(res, {
      statusCode: 200,
      message: "Achievements fetched successfully",
      data: achievements,
    });
  } catch (error) {
    if (error instanceof ZodError) {
      return sendValidationError(res, error);
    }
    if (error instanceof ApiError) {
      return sendApiError(res, error);
    }
    next(error);
  }
};



export const getStudentStats = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const {
      params: { id },
    } = getStudentStatsSchema.parse({
      params: req.params,
      query: req.query,
    });

    const stats = await getStudentStatsService(id);

    if (!stats) {
      return APIResponse.error(res, {
        statusCode: 404,
        message: "Student not found",
      });
    }

    return APIResponse.success(res, {
      statusCode: 200,
      message: "Student stats fetched successfully",
      data: stats,
    });
  } catch (error) {
    if (error instanceof ZodError) {
      return sendValidationError(res, error);
    }
    if (error instanceof ApiError) {
      return sendApiError(res, error);
    }
    next(error);
  }
};


export const createSession = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const {
      params: { id },
      body,
    } = createSessionSchema.parse({
      params: req.params,
      body: req.body,
    });

    const session = await createSessionService(id, body);

    if (!session) {
      return APIResponse.error(res, {
        statusCode: 404,
        message: "Student not found",
      });
    }

    return APIResponse.success(res, {
      statusCode: 201,
      message: "Session created successfully",
      data: session,
    });
  } catch (error) {
    if (error instanceof ZodError) {
      return sendValidationError(res, error);
    }
    next(error);
  }
};
  
