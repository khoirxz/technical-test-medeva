import { fetchJson } from './http'
import type { IKategoriRuanganListParams, IKategoriRuanganListResponse } from '@medeva/shared'

export function getKategoriRuangan(params: IKategoriRuanganListParams) {
  const searchParams = new URLSearchParams({
    page: String(params.page),
    perPage: String(params.perPage),
  })

  if (params.search.trim()) {
    searchParams.set('search', params.search.trim())
  }

  return fetchJson<IKategoriRuanganListResponse>(`/kategori-ruangan?${searchParams.toString()}`)
}
