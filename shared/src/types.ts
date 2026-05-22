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
  jumlahKamar: number;
  hargaRuangan: string;
  fasilitasRuangan: string | null;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface IJwtPayload {
  userId: string;
  klinikId: string;
  namaLengkap: string;
  isAdmin: boolean;
}

export interface IAuthUser {
  id: string;
  klinikId: string;
  namaLengkap: string;
  email: string;
  isAdmin: boolean;
}

export interface ILoginPayload {
  klinikId: string;
  email: string;
  password: string;
}

export interface ILoginResponse {
  token: string;
  user: IAuthUser;
}

export interface IApiErrorResponse {
  message: string;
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

export interface IKategoriRuanganListItem {
  id: string;
  namaRuangan: string;
  jumlahKamar: number;
  hargaRuangan: string;
  jenisKelamin: string | null;
  usia: string | null;
  penyakit: string | null;
  fasilitasRuangan: string | null;
  isActive: boolean;
  kelasRuanganId: string;
  kelasRuangan: {
    namaKelas: string;
  };
}

export type IKategoriRuanganListParams = Required<
  Pick<IPaginationQuery, "page" | "perPage" | "search">
> & { status?: "all" | "active" | "inactive" };

export type IKategoriRuanganListResponse = IPaginatedResponse<IKategoriRuanganListItem>;

export interface IKategoriRuanganCreatePayload {
  kelasRuanganId: string;
  namaRuangan: string;
  jumlahKamar: number;
  hargaRuangan: string;
  jenisKelamin?: string | null;
  usia?: string | null;
  penyakit?: string | null;
  fasilitasRuangan?: string | null;
  isActive?: boolean;
}

export interface IKategoriRuanganUpdatePayload {
  kelasRuanganId?: string;
  namaRuangan?: string;
  jumlahKamar?: number;
  hargaRuangan?: string;
  jenisKelamin?: string | null;
  usia?: string | null;
  penyakit?: string | null;
  fasilitasRuangan?: string | null;
  isActive?: boolean;
}

export interface IKelasRuanganListItem {
  id: string;
  namaKelas: string;
  isActive: boolean;
}

export type IKelasRuanganListParams = Required<
  Pick<IPaginationQuery, "page" | "perPage" | "search">
> & { status?: "all" | "active" | "inactive" };

export type IKelasRuanganListResponse = IPaginatedResponse<IKelasRuanganListItem>;

export interface IKelasRuanganCreatePayload {
  namaKelas: string;
  isActive?: boolean;
}

export interface IKelasRuanganUpdatePayload {
  namaKelas?: string;
  isActive?: boolean;
}
