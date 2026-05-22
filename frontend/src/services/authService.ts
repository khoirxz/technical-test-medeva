import { fetchJson } from './http'
import type { ILoginPayload, ILoginResponse } from '@medeva/shared'

export function login(payload: ILoginPayload) {
  return fetchJson<ILoginResponse>('/auth/login', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}
