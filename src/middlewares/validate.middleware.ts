import { Request, Response, NextFunction } from "express";
import { ZodSchema, ZodError } from "zod";
import { ValidationError } from "../utils/apiError";

export const validate =
  (schema: ZodSchema) => (req: Request, res: Response, next: NextFunction) => {
    try {
      const payload = req.method === "GET" ? req.query : req.body;
      schema.parse(payload);
      next();
    } catch (err: any) {
      if (err instanceof ZodError) {
        const details = err.issues.map((issue) => ({
          field: issue.path.join("."),
          message: issue.message,
          code: issue.code,
        }));
        next(new ValidationError("Validation failed", details));
      } else {
        next(new ValidationError("Validation failed", err));
      }
    }
  };
