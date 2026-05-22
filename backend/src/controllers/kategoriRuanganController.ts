import type { Request, Response } from "express";
import type { IApiErrorResponse, IKategoriRuanganListResponse } from "@medeva/shared";
import prisma from "../database/prisma";

const DEFAULT_PAGE = 1;
const DEFAULT_PER_PAGE = 10;
const MAX_PER_PAGE = 50;

function parsePositiveInteger(value: unknown, fallback: number) {
  const parsed = Number(value);

  if (!Number.isInteger(parsed) || parsed < 1) {
    return fallback;
  }

  return parsed;
}

export const getKategoriRuangan = async (
  req: Request,
  res: Response<IKategoriRuanganListResponse | IApiErrorResponse>,
) => {
  if (!req.user) {
    res.status(401).json({ message: "Token tidak valid" });
    return;
  }

  const page = parsePositiveInteger(req.query.page, DEFAULT_PAGE);
  const rawPerPage = parsePositiveInteger(req.query.perPage, DEFAULT_PER_PAGE);
  const perPage = Math.min(rawPerPage, MAX_PER_PAGE);
  const search = typeof req.query.search === "string" ? req.query.search.trim() : "";
  const searchFilter = search
    ? {
        OR: [
          { namaRuangan: { contains: search } },
          { jenisKelamin: { contains: search } },
          { usia: { contains: search } },
          { penyakit: { contains: search } },
          { fasilitasRuangan: { contains: search } },
          { kelasRuangan: { is: { namaKelas: { contains: search } } } },
        ],
      }
    : {};
  const where = {
    klinikId: req.user.klinikId,
    isActive: true,
    ...searchFilter,
  };
  const [total, data] = await Promise.all([
    prisma.kategoriRuangan.count({ where }),
    prisma.kategoriRuangan.findMany({
      where,
      include: {
        kelasRuangan: {
          select: {
            namaKelas: true,
          },
        },
      },
      orderBy: {
        namaRuangan: "asc",
      },
      skip: (page - 1) * perPage,
      take: perPage,
    }),
  ]);

  res.json({
    data,
    total,
    page,
    perPage,
    totalPages: Math.ceil(total / perPage),
  });
};
