import { cn } from "@/utils"

const STATUSES: Record<string, { label: string; className: string }> = {
  open: { label: "Otwarte", className: "bg-[#49D968]" },
  canceled: { label: "Anulowane", className: "bg-[#FE6265]" },
  closed: { label: "Zakończone", className: "bg-[#1E6EF3]" },
}

export const UserAnnouncementStatusTag = ({ status }: { status: string }) => {
  const { label, className } = STATUSES[status] ?? STATUSES.closed

  return (
    <div className={cn("px-3 py-1 rounded-lg w-fit h-fit", className)}>
      <p className="text-white font-bold text-xs">{label}</p>
    </div>
  )
}