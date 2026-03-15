import { Request, Response, NextFunction } from "express";
import { ZodSchema, ZodError } from "zod";
import { ValidationError } from "../utils/apiError";

export const validate =
  (schema: ZodSchema) =>
  (req: Request, _res: Response, next: NextFunction) => {
    try {
      const payload = req.method === "GET" ? req.query : req.body;

      const parsed = schema.parse(payload);

      if (req.method === "GET") {
  Object.assign(req.query, parsed);
      } else {
        req.body = parsed;
      }

      next();
    } catch (err) {
      if (err instanceof ZodError) {
        const details = err.issues.map((issue) => ({
          field: issue.path.join("."),
          message: issue.message,
          code: issue.code,
        }));

        return next(new ValidationError("Validation failed", details));
      }

      next(err);
    }
  };