import { Request, Response, NextFunction } from "express";
import { ApiError } from "../utils/apiError";

export default function errorHandler(
  err: any,
  req: Request,
  res: Response,
  next: NextFunction,
) {
  console.error(err);

  const isApiError = err instanceof ApiError;
  const status = isApiError ? err.status : 500;
  const message = isApiError ? err.message : "Internal Server Error";
  const details = isApiError ? err.details : err?.errors || err?.detail;

  const body: Record<string, any> = {
    status,
    error: isApiError ? "api_error" : "internal_error",
    message,
  };

  if (details !== undefined) {
    body.details = details;
  }

  res.status(status).json(body);
}
