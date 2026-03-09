import ApiService from '@/apis/api'

export type DashboardSummary = {
  raise_count: number
  livestock_count: number
  total_expenses: number
  total_sales: number
  net_income: number
  upcoming_events: number
  pending_reminders: number
  low_stock_items: number
}

export const DashboardService = {
  summary() {
    return ApiService.query<DashboardSummary>('/dashboard/summary')
  },
}
