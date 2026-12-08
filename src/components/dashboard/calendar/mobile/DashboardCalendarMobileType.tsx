'use client'
import { useState } from "react"
import { CalendarCog } from "lucide-react"
import { DashboardCalendarMobileCalendarTypeDropdown } from "./DashboardCalendarMobileCalendarTypeDropdown"

export const DashboardCalendarMobileType = () => {
  const [open, setOpen] = useState(false)

  return (
    <>
      <button
        type="button"
        aria-label="Zmień widok kalendarza"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen(true)}
        className="relative border-[0.5px] border-[#D4D4D4] p-1 bg-[#F2F4F8] rounded-md"
      >
        <CalendarCog size={25} color="#000" strokeWidth={1} aria-hidden />
      </button>
      <DashboardCalendarMobileCalendarTypeDropdown open={open} onClose={() => setOpen(false)} />
    </>
  )
}