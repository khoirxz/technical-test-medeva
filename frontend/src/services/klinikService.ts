import { fetchJson } from './http'
import type { IKlinik } from '@medeva/shared'

export function getKlinik() {
  return fetchJson<IKlinik>('/klinik')
}
