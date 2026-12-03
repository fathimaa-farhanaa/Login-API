import { AppError } from "./utils/error";
import { Request, Response, NextFunction } from "express";

export function errorHandler(err: Error, req: Request, res: Response, next: NextFunction): void {
  if (err instanceof AppError) {
    res.status(err.statusCode).json({ message: err.message });
    return;
  }
  console.error("Unhandled Server Error:", err);
  res.status(500).json({ message: "Internal server error", code: "INTERNAL_ERROR" });
}