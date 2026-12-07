// 15min → 6h, every 15 minutes. Label and value always match
const durationLabel = (minutes: number) => {
  const hours = Math.floor(minutes / 60)
  const rest = minutes % 60
  if (hours === 0) return `${rest}min`
  return rest ? `${hours}h ${rest}min` : `${hours}h`
}

export const DURATION_OPTIONS = Array.from({ length: 24 }, (_, i) => {
  const value = (i + 1) * 15
  return { value, label: durationLabel(value) }
})