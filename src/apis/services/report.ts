import { API_URL } from '@/apis/config'
import JwtService from '@/apis/jwt'

async function download(path: string, filename: string) {
  const token = JwtService.getToken()
  const response = await fetch(`${API_URL}${path}`, {
    method: 'GET',
    headers: {
      Authorization: token ? `Bearer ${token}` : '',
    },
  })

  if (!response.ok) {
    const text = await response.text()
    throw new Error(text || 'Failed to download report')
  }

  const blob = await response.blob()
  const url = window.URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  document.body.appendChild(link)
  link.click()
  link.remove()
  window.URL.revokeObjectURL(url)
}

export const ReportService = {
  downloadAccountingCsv() {
    return download('/report/accounting.csv', 'accounting-report.csv')
  },
  downloadFeedInventoryCsv() {
    return download('/report/feed-inventory.csv', 'feed-inventory-report.csv')
  },
}
