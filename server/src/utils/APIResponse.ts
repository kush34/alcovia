import { Response } from "express";

class APIResponse {
  static success(
    res: Response,
    {
      data,
      statusCode = 200,
    }: {
      data: unknown;
      statusCode?: number;
      message?: string;
    }
  ) {
    return res.status(statusCode).json(data);
  }

  static error(
    res: Response,
    {
      error,
      message,
      code,
      statusCode = 500,
    }: {
      error?: string;
      message?: string;
      code?: string;
      statusCode?: number;
    }
  ) {
    return res.status(statusCode).json({
      error: error ?? message ?? "Something went wrong",
      code:
        code ??
        (statusCode === 400
          ? "BAD_REQUEST"
          : statusCode === 404
            ? "NOT_FOUND"
            : "INTERNAL_SERVER_ERROR"),
    });
  }
}

export default APIResponse;
