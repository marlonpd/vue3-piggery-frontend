export function toDateInput(value: string | undefined) {
  if (!value) return ''
  return new Date(value).toISOString().slice(0, 10)
}
