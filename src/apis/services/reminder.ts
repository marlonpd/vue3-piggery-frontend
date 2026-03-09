import ApiService from '@/apis/api'

export type Reminder = {
  _id: string
  title: string
  description?: string
  category: string
  due_date: string
  status: 'pending' | 'done'
}

export const ReminderService = {
  list(status?: string) {
    return ApiService.query<Reminder[]>('/reminder', status ? { status } : undefined)
  },
  create(payload: Partial<Reminder>) {
    return ApiService.post<Reminder>('/reminder/save', payload)
  },
  update(payload: Partial<Reminder> & { id: string }) {
    return ApiService.post<Reminder>('/reminder/update', payload)
  },
  markDone(id: string) {
    return ApiService.post<Reminder>('/reminder/mark-done', { id })
  },
  delete(id: string) {
    return ApiService.post('/reminder/delete', { id })
  },
}
