import { Request, Response } from "express";

interface HealthResponse {
  status: string;
  timestamp: string;
  uptime: number;
}

export const healthCheck = (_req: Request, res: Response<HealthResponse>) => {
  res.json({
    status: "ok",
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
  });
};
