import type { Request, Response } from "express";
import * as yup from "yup";
import type {
  IApiErrorResponse,
  IKategoriRuanganCreatePayload,
  IKategoriRuanganListItem,
  IKategoriRuanganListResponse,
  IKategoriRuanganUpdatePayload,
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

const createKategoriRuanganSchema = yup.object({
  kelasRuanganId: yup.string().required("Kelas ruangan wajib diisi"),
  namaRuangan: yup.string().required("Nama ruangan wajib diisi"),
  jumlahKamar: yup.number().integer().min(0).default(0),
  hargaRuangan: yup.string().required("Harga ruangan wajib diisi"),
  jenisKelamin: yup.string().nullable().default(null),
  usia: yup.string().nullable().default(null),
  penyakit: yup.string().nullable().default(null),
  fasilitasRuangan: yup.string().nullable().default(null),
  isActive: yup.boolean().default(true),
});

const updateKategoriRuanganSchema = yup.object({
  kelasRuanganId: yup.string().optional(),
  namaRuangan: yup.string().optional(),
  jumlahKamar: yup.number().integer().min(0).optional(),
  hargaRuangan: yup.string().optional(),
  jenisKelamin: yup.string().nullable().optional(),
  usia: yup.string().nullable().optional(),
  penyakit: yup.string().nullable().optional(),
  fasilitasRuangan: yup.string().nullable().optional(),
  isActive: yup.boolean().optional(),
});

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
      // Hitung berapa banyak data yang harus dilewati berdasarkan halaman saat ini dan ukuran halaman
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

export const getKategoriRuanganById = async (
  req: Request,
  res: Response<IKategoriRuanganListItem | IApiErrorResponse>,
) => {
  if (!req.user) {
    res.status(401).json({ message: "Token tidak valid" });
    return;
  }

  const id = getParamId(req);

  const kategoriRuangan = await prisma.kategoriRuangan.findFirst({
    where: {
      id,
      klinikId: req.user.klinikId,
    },
    include: {
      kelasRuangan: {
        select: { namaKelas: true },
      },
    },
  });

  if (!kategoriRuangan) {
    res.status(404).json({ message: "Kategori ruangan tidak ditemukan" });
    return;
  }

  const item: IKategoriRuanganListItem = {
    id: kategoriRuangan.id,
    namaRuangan: kategoriRuangan.namaRuangan,
    jumlahKamar: kategoriRuangan.jumlahKamar,
    hargaRuangan: kategoriRuangan.hargaRuangan,
    jenisKelamin: kategoriRuangan.jenisKelamin,
    usia: kategoriRuangan.usia,
    penyakit: kategoriRuangan.penyakit,
    fasilitasRuangan: kategoriRuangan.fasilitasRuangan,
    isActive: kategoriRuangan.isActive,
    kelasRuanganId: kategoriRuangan.kelasRuanganId,
    kelasRuangan: { namaKelas: kategoriRuangan.kelasRuangan.namaKelas },
  };

  res.json(item);
};

export const createKategoriRuangan = async (
  req: Request,
  res: Response<IKategoriRuanganListItem | IApiErrorResponse>,
) => {
  if (!req.user) {
    res.status(401).json({ message: "Token tidak valid" });
    return;
  }

  const payload: IKategoriRuanganCreatePayload =
    await createKategoriRuanganSchema.validate(req.body, {
      abortEarly: false,
      stripUnknown: true,
    });

  const kelasRuangan = await prisma.kelasRuangan.findFirst({
    where: {
      id: payload.kelasRuanganId,
      klinikId: req.user.klinikId,
    },
  });

  if (!kelasRuangan) {
    res.status(400).json({ message: "Kelas ruangan tidak ditemukan" });
    return;
  }

  const kategoriRuangan = await prisma.kategoriRuangan.create({
    data: {
      klinikId: req.user.klinikId,
      kelasRuanganId: payload.kelasRuanganId,
      namaRuangan: payload.namaRuangan,
      jumlahKamar: payload.jumlahKamar,
      hargaRuangan: payload.hargaRuangan,
      jenisKelamin: payload.jenisKelamin ?? null,
      usia: payload.usia ?? null,
      penyakit: payload.penyakit ?? null,
      fasilitasRuangan: payload.fasilitasRuangan ?? null,
      isActive: payload.isActive ?? true,
    },
    include: {
      kelasRuangan: {
        select: { namaKelas: true },
      },
    },
  });

  const item: IKategoriRuanganListItem = {
    id: kategoriRuangan.id,
    namaRuangan: kategoriRuangan.namaRuangan,
    jumlahKamar: kategoriRuangan.jumlahKamar,
    hargaRuangan: kategoriRuangan.hargaRuangan,
    jenisKelamin: kategoriRuangan.jenisKelamin,
    usia: kategoriRuangan.usia,
    penyakit: kategoriRuangan.penyakit,
    fasilitasRuangan: kategoriRuangan.fasilitasRuangan,
    isActive: kategoriRuangan.isActive,
    kelasRuanganId: kategoriRuangan.kelasRuanganId,
    kelasRuangan: { namaKelas: kategoriRuangan.kelasRuangan.namaKelas },
  };

  res.status(201).json(item);
};

export const updateKategoriRuangan = async (
  req: Request,
  res: Response<IKategoriRuanganListItem | IApiErrorResponse>,
) => {
  if (!req.user) {
    res.status(401).json({ message: "Token tidak valid" });
    return;
  }

  const id = getParamId(req);

  const payload: IKategoriRuanganUpdatePayload =
    await updateKategoriRuanganSchema.validate(req.body, {
      abortEarly: false,
      stripUnknown: true,
    });

  const existing = await prisma.kategoriRuangan.findFirst({
    where: {
      id,
      klinikId: req.user.klinikId,
    },
  });

  if (!existing) {
    res.status(404).json({ message: "Kategori ruangan tidak ditemukan" });
    return;
  }

  if (payload.kelasRuanganId) {
    const kelasRuangan = await prisma.kelasRuangan.findFirst({
      where: {
        id: payload.kelasRuanganId,
        klinikId: req.user.klinikId,
      },
    });

    if (!kelasRuangan) {
      res.status(400).json({ message: "Kelas ruangan tidak ditemukan" });
      return;
    }
  }

  const updateData: Record<string, unknown> = {};
  if (payload.kelasRuanganId !== undefined) updateData.kelasRuanganId = payload.kelasRuanganId;
  if (payload.namaRuangan !== undefined) updateData.namaRuangan = payload.namaRuangan;
  if (payload.jumlahKamar !== undefined) updateData.jumlahKamar = payload.jumlahKamar;
  if (payload.hargaRuangan !== undefined) updateData.hargaRuangan = payload.hargaRuangan;
  if (payload.jenisKelamin !== undefined) updateData.jenisKelamin = payload.jenisKelamin;
  if (payload.usia !== undefined) updateData.usia = payload.usia;
  if (payload.penyakit !== undefined) updateData.penyakit = payload.penyakit;
  if (payload.fasilitasRuangan !== undefined) updateData.fasilitasRuangan = payload.fasilitasRuangan;
  if (payload.isActive !== undefined) updateData.isActive = payload.isActive;

  const kategoriRuangan = await prisma.kategoriRuangan.update({
    where: { id },
    data: updateData,
    include: {
      kelasRuangan: {
        select: { namaKelas: true },
      },
    },
  });

  const item: IKategoriRuanganListItem = {
    id: kategoriRuangan.id,
    namaRuangan: kategoriRuangan.namaRuangan,
    jumlahKamar: kategoriRuangan.jumlahKamar,
    hargaRuangan: kategoriRuangan.hargaRuangan,
    jenisKelamin: kategoriRuangan.jenisKelamin,
    usia: kategoriRuangan.usia,
    penyakit: kategoriRuangan.penyakit,
    fasilitasRuangan: kategoriRuangan.fasilitasRuangan,
    isActive: kategoriRuangan.isActive,
    kelasRuanganId: kategoriRuangan.kelasRuanganId,
    kelasRuangan: { namaKelas: kategoriRuangan.kelasRuangan.namaKelas },
  };

  res.json(item);
};
