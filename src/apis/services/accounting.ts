import ApiService from '@/apis/api'

export type Accounting = {
  _id: string
  raise_id: string
  description: string
  entry_type: string
  amount: number
}

export const AccountingService = {
  list(raise_id: string) {
    return ApiService.query<Accounting[]>('/accounting', { raise_id })
  },
  create(payload: Partial<Accounting>) {
    return ApiService.post<Accounting>('/accounting/save', payload)
  },
  update(payload: { id: string; description: string; entry_type: string; amount: number }) {
    return ApiService.post<Accounting>('/accounting/update', payload)
  },
  delete(id: string) {
    return ApiService.post('/accounting/delete', { id })
  },
}
