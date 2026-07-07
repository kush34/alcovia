import { Request, Response, NextFunction } from "express";
import { createSessionSchema, getSessionByIdSchema, getStudentAchievementsSchema, getStudentByIdSchema, getStudentSessionsSchema, getStudentStatsSchema } from "../validators/student.validator";
import { createSessionService, getSessionByIdService, getStudentAchievementsService, getStudentByIdService, getStudentSessionsService, getStudentStatsService } from "../service/student.service";
import APIResponse from "../utils/APIResponse";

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
        message: `Student not found with id ${id}`,
      });
    }

    return APIResponse.success(res, {
      statusCode: 200,
      message: "Student fetched successfully",
      data: student,
    });
  } catch (error) {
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
        message: `Session ${sessionId} not found for student ${id}`,
      });
    }

    return APIResponse.success(res, {
      statusCode: 200,
      message: "Session fetched successfully",
      data: session,
    });
  } catch (error) {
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
        message: `Student not found with id ${id}`,
      });
    }

    return APIResponse.success(res, {
      statusCode: 200,
      message: "Achievements fetched successfully",
      data: achievements,
    });
  } catch (error) {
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
        message: `Student not found with id ${id}`,
      });
    }

    return APIResponse.success(res, {
      statusCode: 200,
      message: "Student stats fetched successfully",
      data: stats,
    });
  } catch (error) {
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
        message: `Student not found with id ${id}`,
      });
    }

    return APIResponse.success(res, {
      statusCode: 201,
      message: "Session created successfully",
      data: session,
    });
  } catch (error) {
    next(error);
  }
};
