import ApiService from '@/apis/api'

export type FeedInventoryItem = {
  _id: string
  item_name: string
  unit: string
  quantity: number
  reorder_level: number
  cost_per_unit: number
  supplier?: string
  notes?: string
}

export const FeedInventoryService = {
  list() {
    return ApiService.query<FeedInventoryItem[]>('/feed-inventory')
  },
  create(payload: Partial<FeedInventoryItem>) {
    return ApiService.post<FeedInventoryItem>('/feed-inventory/save', payload)
  },
  update(payload: Partial<FeedInventoryItem> & { id: string }) {
    return ApiService.post<FeedInventoryItem>('/feed-inventory/update', payload)
  },
  delete(id: string) {
    return ApiService.post('/feed-inventory/delete', { id })
  },
}
