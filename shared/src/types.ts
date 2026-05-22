export type UserRole = "admin" | "user";

export interface IUser {
  id: string;
  klinikId: string;
  namaLengkap: string;
  email: string;
  passwordHash: string;
  isAdmin: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface IKlinik {
  id: string;
  nama: string;
  alamat: string | null;
  kodeAuth: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface IKelasRuangan {
  id: string;
  klinikId: string;
  namaKelas: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface IKategoriRuangan {
  id: string;
  klinikId: string;
  kelasRuanganId: string;
  jenisKelamin: string | null;
  usia: string | null;
  penyakit: string | null;
  namaRuangan: string;
  hargaRuangan: string;
  fasilitasRuangan: string | null;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface IJwtPayload {
  userId: string;
  namaLengkap: string;
  isAdmin: boolean;
}

export interface IPaginationQuery {
  page?: number;
  perPage?: number;
  search?: string;
}

export interface IPaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  perPage: number;
  totalPages: number;
}
