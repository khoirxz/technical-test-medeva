import { fetchJson } from './http'
import type {
  IKategoriRuanganListParams,
  IKategoriRuanganListResponse,
  IKategoriRuanganListItem,
  IKategoriRuanganCreatePayload,
  IKategoriRuanganUpdatePayload,
} from '@medeva/shared'

export function getKategoriRuangan(params: IKategoriRuanganListParams) {
  const searchParams = new URLSearchParams({
    page: String(params.page),
    perPage: String(params.perPage),
  })

  if (params.search.trim()) {
    searchParams.set('search', params.search.trim())
  }

  if (params.status && params.status !== 'all') {
    searchParams.set('status', params.status)
  }

  return fetchJson<IKategoriRuanganListResponse>(`/kategori-ruangan?${searchParams.toString()}`)
}

export function getKategoriRuanganById(id: string) {
  return fetchJson<IKategoriRuanganListItem>(`/kategori-ruangan/${id}`)
}

export function createKategoriRuangan(payload: IKategoriRuanganCreatePayload) {
  return fetchJson<IKategoriRuanganListItem>('/kategori-ruangan', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export function updateKategoriRuangan(id: string, payload: IKategoriRuanganUpdatePayload) {
  return fetchJson<IKategoriRuanganListItem>(`/kategori-ruangan/${id}`, {
    method: 'PUT',
    body: JSON.stringify(payload),
  })
}
