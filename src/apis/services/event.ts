import ApiService from '@/apis/api'

export type PigEvent = {
  _id: string
  raise_id: string
  title: string
  event_date: string
}

export const EventService = {
  list(raise_id: string) {
    return ApiService.query<PigEvent[]>('/event', { raise_id })
  },
  create(payload: Partial<PigEvent>) {
    return ApiService.post<PigEvent>('/event/save', payload)
  },
  update(payload: { id: string; title: string; event_date: string }) {
    return ApiService.post<PigEvent>('/event/update', payload)
  },
  delete(id: string) {
    return ApiService.post('/event/delete', { id })
  },
}
