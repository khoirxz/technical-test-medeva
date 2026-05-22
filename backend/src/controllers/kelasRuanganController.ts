import type { Request, Response } from "express";
import * as yup from "yup";
import type {
  IApiErrorResponse,
  IKelasRuanganCreatePayload,
  IKelasRuanganListResponse,
  IKelasRuanganListItem,
  IKelasRuanganUpdatePayload,
} from "@medeva/shared";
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

function getParamId(req: Request): string {
  const id = req.params.id;
  return Array.isArray(id) ? id[0] : id;
}

const createKelasRuanganSchema = yup.object({
  namaKelas: yup.string().required("Nama kelas wajib diisi"),
  isActive: yup.boolean().default(true),
});

const updateKelasRuanganSchema = yup.object({
  namaKelas: yup.string().optional(),
  isActive: yup.boolean().optional(),
});

export const getKelasRuanganList = async (
  req: Request,
  res: Response<IKelasRuanganListResponse | IApiErrorResponse>,
) => {
  if (!req.user) {
    res.status(401).json({ message: "Token tidak valid" });
    return;
  }

  const page = parsePositiveInteger(req.query.page, DEFAULT_PAGE);
  const rawPerPage = parsePositiveInteger(req.query.perPage, DEFAULT_PER_PAGE);
  const perPage = Math.min(rawPerPage, MAX_PER_PAGE);
  const search =
    typeof req.query.search === "string" ? req.query.search.trim() : "";
  const searchFilter = search
    ? { namaKelas: { contains: search } }
    : {};

  const status = typeof req.query.status === "string" ? req.query.status : "all";
  const statusFilter =
    status === "active"
      ? { isActive: true }
      : status === "inactive"
        ? { isActive: false }
        : {};

  const where = {
    klinikId: req.user.klinikId,
    ...searchFilter,
    ...statusFilter,
  };

  const [total, data] = await Promise.all([
    prisma.kelasRuangan.count({ where }),
    prisma.kelasRuangan.findMany({
      where,
      orderBy: { namaKelas: "asc" },
      skip: (page - 1) * perPage,
      take: perPage,
    }),
  ]);

  const items: IKelasRuanganListItem[] = data.map((k) => ({
    id: k.id,
    namaKelas: k.namaKelas,
    isActive: k.isActive,
  }));

  res.json({
    data: items,
    total,
    page,
    perPage,
    totalPages: Math.ceil(total / perPage),
  });
};

export const getKelasRuanganById = async (
  req: Request,
  res: Response<IKelasRuanganListItem | IApiErrorResponse>,
) => {
  if (!req.user) {
    res.status(401).json({ message: "Token tidak valid" });
    return;
  }

  const id = getParamId(req);

  const kelasRuangan = await prisma.kelasRuangan.findFirst({
    where: {
      id,
      klinikId: req.user.klinikId,
    },
  });

  if (!kelasRuangan) {
    res.status(404).json({ message: "Kelas ruangan tidak ditemukan" });
    return;
  }

  res.json({
    id: kelasRuangan.id,
    namaKelas: kelasRuangan.namaKelas,
    isActive: kelasRuangan.isActive,
  });
};

export const createKelasRuangan = async (
  req: Request,
  res: Response<IKelasRuanganListItem | IApiErrorResponse>,
) => {
  if (!req.user) {
    res.status(401).json({ message: "Token tidak valid" });
    return;
  }

  const payload: IKelasRuanganCreatePayload =
    await createKelasRuanganSchema.validate(req.body, {
      abortEarly: false,
      stripUnknown: true,
    });

  const kelasRuangan = await prisma.kelasRuangan.create({
    data: {
      klinikId: req.user.klinikId,
      namaKelas: payload.namaKelas,
      isActive: payload.isActive ?? true,
    },
  });

  res.status(201).json({
    id: kelasRuangan.id,
    namaKelas: kelasRuangan.namaKelas,
    isActive: kelasRuangan.isActive,
  });
};

export const updateKelasRuangan = async (
  req: Request,
  res: Response<IKelasRuanganListItem | IApiErrorResponse>,
) => {
  if (!req.user) {
    res.status(401).json({ message: "Token tidak valid" });
    return;
  }

  const id = getParamId(req);

  const payload: IKelasRuanganUpdatePayload =
    await updateKelasRuanganSchema.validate(req.body, {
      abortEarly: false,
      stripUnknown: true,
    });

  const existing = await prisma.kelasRuangan.findFirst({
    where: {
      id,
      klinikId: req.user.klinikId,
    },
  });

  if (!existing) {
    res.status(404).json({ message: "Kelas ruangan tidak ditemukan" });
    return;
  }

  const updateData: Record<string, unknown> = {};
  if (payload.namaKelas !== undefined) updateData.namaKelas = payload.namaKelas;
  if (payload.isActive !== undefined) updateData.isActive = payload.isActive;

  const kelasRuangan = await prisma.kelasRuangan.update({
    where: { id },
    data: updateData,
  });

  res.json({
    id: kelasRuangan.id,
    namaKelas: kelasRuangan.namaKelas,
    isActive: kelasRuangan.isActive,
  });
};
