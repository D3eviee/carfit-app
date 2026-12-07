import { capitalize } from "@/lib/appointment"

// Always Warsaw time, whatever the browser's time zone. Same "Gru 7, 2026" format as before
const DATE_FORMAT = new Intl.DateTimeFormat("pl-PL", {
  timeZone: "Europe/Warsaw",
  day: "numeric",
  month: "short",
  year: "numeric",
})

export const AppointmentsDateCell = ({ date }: { date: Date | string }) => {
  const parts = DATE_FORMAT.formatToParts(new Date(date))
  const part = (type: Intl.DateTimeFormatPartTypes) => parts.find((p) => p.type === type)?.value ?? ""

  return (
    <div className="flex flex-row gap-0.5 text-xs tracking-tight px-1 min-w-24 lg:text-sm">
      <p className="text-[#111]">{`${capitalize(part("month"))} ${part("day")},`}</p>
      <p className="text-[#333]">{part("year")}</p>
    </div>
  )
}