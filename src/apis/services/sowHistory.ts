import ApiService from '@/apis/api'

export type SowHistory = {
  _id: string
  raise_id: string
  boar_name: string
  boar_breed: string
  breed_date: string
  remarks?: string
}

export const SowHistoryService = {
  list(raise_id: string) {
    return ApiService.query<SowHistory[]>('/sow-history', { raise_id })
  },
  create(payload: Record<string, unknown>) {
    return ApiService.post<SowHistory>('/sow-history/save', payload)
  },
  update(payload: Record<string, unknown>) {
    return ApiService.post<SowHistory>('/sow-history/update', payload)
  },
  delete(id: string) {
    return ApiService.post('/sow-history/delete', { id })
  },
}
