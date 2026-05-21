export type UserRole = "admin" | "user";

export interface IUser {
  id: number;
  username: string;
  email: string;
  password: string;
  role: UserRole;
  klinik_id: number;
}

export interface IKategoriRuangan {
  id: number;
  nama: string;
  deskripsi: string | null;
  kelas_ruangan_id: number;
}

export interface IKlinik {
  id: number;
  nama: string;
}

export interface IKelasRuangan {
  id: number;
  nama: string;
}

export interface IJwtPayload {
  userId: number;
  username: string;
  role: UserRole;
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
