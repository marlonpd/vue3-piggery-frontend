import ApiService from '@/apis/api'

export type FeedingGuide = {
  _id: string
  raise_id: string
  from_date: string
  to_date: string
  feeding_period: string
  feed_type: string
  feed_name: string
  grams: number
}

export const FeedingGuideService = {
  list(raise_id: string) {
    return ApiService.query<FeedingGuide[]>('/feeding-guide', { raise_id })
  },
  create(payload: Partial<FeedingGuide>) {
    return ApiService.post<FeedingGuide>('/feeding-guide/save', payload)
  },
  delete(id: string) {
    return ApiService.post('/feeding-guide/delete', { id })
  },
}
