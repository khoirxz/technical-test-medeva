import { fetchJson } from './http'
import type {
  IKelasRuanganListParams,
  IKelasRuanganListResponse,
  IKelasRuanganCreatePayload,
  IKelasRuanganUpdatePayload,
  IKelasRuanganListItem,
} from '@medeva/shared'

export function getKelasRuanganList(params: IKelasRuanganListParams) {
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

  return fetchJson<IKelasRuanganListResponse>(`/kelas-ruangan?${searchParams.toString()}`)
}

export function getKelasRuanganById(id: string) {
  return fetchJson<IKelasRuanganListItem>(`/kelas-ruangan/${id}`)
}

export function createKelasRuangan(payload: IKelasRuanganCreatePayload) {
  return fetchJson<IKelasRuanganListItem>('/kelas-ruangan', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export function updateKelasRuangan(id: string, payload: IKelasRuanganUpdatePayload) {
  return fetchJson<IKelasRuanganListItem>(`/kelas-ruangan/${id}`, {
    method: 'PUT',
    body: JSON.stringify(payload),
  })
}
