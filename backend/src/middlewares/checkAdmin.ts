import type { NextFunction, Request, Response } from "express";
import type { IApiErrorResponse } from "@medeva/shared";

export function checkAdmin(
  req: Request,
  res: Response<IApiErrorResponse>,
  next: NextFunction,
) {
  if (!req.user) {
    res.status(401).json({ message: "Token tidak valid" });
    return;
  }

  if (!req.user.isAdmin) {
    res.status(403).json({ message: "Hanya admin yang dapat mengakses" });
    return;
  }

  next();
}
