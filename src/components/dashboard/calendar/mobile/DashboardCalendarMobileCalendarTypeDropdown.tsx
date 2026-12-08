'use client'
import { ReactNode } from "react"
import { createPortal } from "react-dom"
import { Calendar1, CalendarDays } from "lucide-react"
import { useDashboardMobileCalendarTypeStore } from "@/lib/store"

type DropdownProps = {
  open: boolean
  onClose: () => void
}

const OPTIONS: { type: "single-day" | "list"; label: string; icon: ReactNode }[] = [
  { type: "single-day", label: "Dzień", icon: <Calendar1 size={18} color="#333" strokeWidth={1} aria-hidden /> },
  { type: "list", label: "Lista", icon: <CalendarDays size={18} color="#333" strokeWidth={1} aria-hidden /> },
]

export const DashboardCalendarMobileCalendarTypeDropdown = ({ open, onClose }: DropdownProps) => {
  const setMobileCalendarType = useDashboardMobileCalendarTypeStore((store) => store.setMobileCalendarType)
  if (!open) return null

  return createPortal(
    <div className="absolute top-0 right-0 w-full h-lvh z-10" onClick={onClose}>
      <div role="menu" className="absolute top-[74px] left-4 bg-[#F2F4F8] flex flex-col border-[0.5px] border-[#D4D4D4] shadow-md rounded">
        {OPTIONS.map((option, i) => (
          <div key={option.type}>
            {i > 0 && <hr />}
            <button
              type="button"
              role="menuitem"
              onClick={() => {
                setMobileCalendarType(option.type)
                onClose()
              }}
              className="w-full flex flex-row items-center gap-2 pl-4 pr-8 py-1.5"
            >
              {option.icon}
              <span className="text-[#333] text-base font-light">{option.label}</span>
            </button>
          </div>
        ))}
      </div>
    </div>,
    document.body
  )
}