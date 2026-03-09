import { API_URL } from './config'
import JwtService from './jwt'

type ApiOptions = {
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE'
  params?: Record<string, string | number | boolean | undefined>
  body?: unknown
}

async function request<T>(resource: string, options: ApiOptions = {}): Promise<T> {
  const method = options.method || 'GET'
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  }

  const token = JwtService.getToken()
  if (token) {
    headers.Authorization = `Bearer ${token}`
  }

  const query = new URLSearchParams()
  Object.entries(options.params || {}).forEach(([key, value]) => {
    if (value !== undefined) {
      query.append(key, String(value))
    }
  })

  const url = `${API_URL}${resource}${query.toString() ? `?${query.toString()}` : ''}`

  const response = await fetch(url, {
    method,
    headers,
    body: options.body ? JSON.stringify(options.body) : undefined,
  })

  const data = await response.json().catch(() => ({}))

  if (!response.ok) {
    const message = data?.msg || data?.error || 'Request failed'
    if (response.status === 401 || response.status === 403) {
      JwtService.destroyToken()
      if (window.location.pathname !== '/login') {
        window.location.href = '/login'
      }
    }
    throw new Error(message)
  }

  return data as T
}

const ApiService = {
  query<T>(resource: string, params?: Record<string, string | number | boolean | undefined>) {
    return request<T>(resource, { method: 'GET', params })
  },
  post<T>(resource: string, body?: unknown) {
    return request<T>(resource, { method: 'POST', body })
  },
}

export default ApiService
