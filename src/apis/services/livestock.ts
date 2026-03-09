import ApiService from '@/apis/api'

export type Livestock = {
  _id: string
  raise_id: string
  name: string
  weight?: number
  birth_date?: string
}

export const LivestockService = {
  list(raise_id: string) {
    return ApiService.query<Livestock[]>('/livestocks', { raise_id })
  },
  create(payload: Partial<Livestock>) {
    return ApiService.post<Livestock>('/livestocks/save', payload)
  },
  update(payload: { livestock_id: string; name: string; weight?: number; birth_date?: string }) {
    return ApiService.post<Livestock>('/livestocks/update', payload)
  },
  delete(livestock_id: string) {
    return ApiService.post('/livestocks/delete', { livestock_id })
  },
}
