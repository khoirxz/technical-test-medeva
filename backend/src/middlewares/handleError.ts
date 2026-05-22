import { NextFunction, Request, Response } from "express";
import { ValidationError } from "yup";

export const handleError = (
  error: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
) => {
  if (error instanceof ValidationError) {
    res.status(400).json({
      message: "Data yang dikirim belum sesuai",
      errors: error.errors,
    });
    return;
  }

  console.error(error);

  res.status(500).json({
    message: "Terjadi kesalahan pada server",
  });
};
