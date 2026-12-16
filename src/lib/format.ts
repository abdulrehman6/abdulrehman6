const dayFormat = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Karachi",
  day: "numeric",
  month: "short",
  year: "numeric",
})

const stampFormat = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Karachi",
  day: "numeric",
  month: "short",
  year: "numeric",
  hour: "numeric",
  minute: "2-digit",
  hour12: true,
})

function asDate(iso: string) {
  const date = new Date(iso)
  return Number.isNaN(date.getTime()) ? null : date
}

export function formatMonth(iso: string) {
  const date = asDate(iso)
  if (!date) return ""
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Karachi",
    month: "short",
    year: "numeric",
  }).format(date)
}

export function formatDay(iso: string) {
  const date = asDate(iso)
  return date ? dayFormat.format(date) : ""
}

export function formatStamp(iso: string) {
  const date = asDate(iso)
  return date ? `${stampFormat.format(date)} PKT` : ""
}
