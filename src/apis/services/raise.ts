import ApiService from '@/apis/api'

export type Raise = {
  _id: string
  raise_type: string
  name: string
  head_count: number
  breed: string
  hog_pen?: string
  birth_date?: string
  dam_no?: number
  sire_no?: number
  ave_size_of_litter_dam?: number
  teats_count?: number
  rev_to?: string
}

export const RaiseService = {
  list() {
    return ApiService.query<Raise[]>('/raise')
  },
  create(payload: Partial<Raise>) {
    return ApiService.post<Raise>('/raise/save', payload)
  },
  update(payload: Partial<Raise> & { id: string }) {
    return ApiService.post<Raise>('/raise/update', payload)
  },
  delete(id: string) {
    return ApiService.post('/raise/delete', { id })
  },
}
