import { fetchJson } from './http'

export interface KategoriRuangan {
  id: string
  namaRuangan: string
  hargaRuangan: string
  jenisKelamin: string | null
  usia: string | null
  penyakit: string | null
  fasilitasRuangan: string | null
  isActive: boolean
  kelasRuangan?: {
    namaKelas: string
  }
}

export interface RoomListResponse {
  data: KategoriRuangan[]
  total: number
  page: number
  perPage: number
  totalPages: number
}

export interface RoomListParams {
  page: number
  perPage: number
  search: string
}

export function getKategoriRuangan(params: RoomListParams) {
  const searchParams = new URLSearchParams({
    page: String(params.page),
    perPage: String(params.perPage),
  })

  if (params.search.trim()) {
    searchParams.set('search', params.search.trim())
  }

  return fetchJson<RoomListResponse>(`/kategori-ruangan?${searchParams.toString()}`)
}
