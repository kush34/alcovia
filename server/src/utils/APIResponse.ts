import { Response } from "express";

class APIResponse {
  static success(
    res: Response,
    {
      data,
      message = "Success",
      statusCode = 200,
    }: {
      data: unknown;
      message?: string;
      statusCode?: number;
    }
  ) {
    return res.status(statusCode).json({
      success: true,
      message,
      data,
    });
  }

  static error(
    res: Response,
    {
      message = "Something went wrong",
      statusCode = 500,
      errors = null,
    }: {
      message?: string;
      statusCode?: number;
      errors?: unknown;
    }
  ) {
    return res.status(statusCode).json({
      success: false,
      message,
      errors,
    });
  }
}

export default APIResponse;