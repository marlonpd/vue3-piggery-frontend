import ApiService from '@/apis/api'

export type AlertItem = {
  type: 'low_stock' | 'reminder_due' | 'upcoming_event'
  severity: 'high' | 'medium' | 'low'
  title: string
  message: string
  reference_id: string
}

export const AlertsService = {
  list() {
    return ApiService.query<AlertItem[]>('/alerts')
  },
}
