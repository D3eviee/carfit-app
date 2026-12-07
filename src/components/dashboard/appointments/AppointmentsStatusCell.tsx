import { cn } from "@/utils"

const STATUS_STYLES: Record<string, { label: string; className: string }> = {
  reserved: { label: "Zarezerwowana", className: "bg-[#E8F9EE] text-[#15803D] border-[#BBF7D0]" },
  finished: { label: "Zakończona", className: "bg-[#E0ECFF] text-[#1D4ED8] border-[#BFDBFE]" },
  canceled: { label: "Anulowana", className: "bg-[#FEE2E2] text-[#B91C1C] border-[#FCA5A5]" },
}

export const AppointmentsStatusCell = ({ status }: { status: string }) => {
  const { label, className } = STATUS_STYLES[status] ?? STATUS_STYLES.finished

  return (
    <div className={cn("max-w-30 px-3 py-1 rounded-lg text-center h-fit border text-xs font-medium transition", className)}>
      {label}
    </div>
  )
}