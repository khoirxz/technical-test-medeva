import type { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import type { IApiErrorResponse } from "@medeva/shared";
import { isJwtAuthPayload } from "../types/auth";

export function verifyToken(
  req: Request,
  res: Response<IApiErrorResponse>,
  next: NextFunction,
) {
  const authHeader = req.header("Authorization");

  if (!authHeader?.startsWith("Bearer ")) {
    res.status(401).json({ message: "Token tidak ditemukan" });
    return;
  }

  const jwtSecret = process.env.JWT_SECRET;

  if (!jwtSecret) {
    res.status(500).json({ message: "JWT_SECRET belum diatur" });
    return;
  }

  try {
    const payload = jwt.verify(authHeader.slice("Bearer ".length), jwtSecret);

    if (!isJwtAuthPayload(payload)) {
      res.status(401).json({ message: "Token tidak valid" });
      return;
    }

    req.user = {
      userId: payload.userId,
      klinikId: payload.klinikId,
      namaLengkap: payload.namaLengkap,
      isAdmin: payload.isAdmin,
    };

    next();
  } catch {
    res.status(401).json({ message: "Token tidak valid" });
  }
}
