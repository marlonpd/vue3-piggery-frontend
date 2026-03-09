import ApiService from '@/apis/api'

export type Note = {
  _id: string
  raise_id: string
  title: string
  description: string
}

export const NoteService = {
  list(raise_id: string) {
    return ApiService.query<Note[]>('/note', { raise_id })
  },
  create(payload: Partial<Note>) {
    return ApiService.post<Note>('/note/save', payload)
  },
  update(payload: { id: string; title: string; description: string }) {
    return ApiService.post<Note>('/note/update', payload)
  },
  delete(id: string) {
    return ApiService.post('/note/delete', { id })
  },
}
