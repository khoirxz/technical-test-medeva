import type { Request, Response } from "express";
import type { IApiErrorResponse, IKlinik } from "@medeva/shared";
import prisma from "../database/prisma";

export const getKlinik = async (
  req: Request,
  res: Response<IKlinik | IApiErrorResponse>,
) => {
  if (!req.user) {
    res.status(401).json({ message: "Token tidak valid" });
    return;
  }

  const klinik = await prisma.klinik.findFirst({
    where: { id: req.user.klinikId },
  });

  if (!klinik) {
    res.status(404).json({ message: "Klinik tidak ditemukan" });
    return;
  }

  res.json(klinik);
};
