import { useModalStore, useWorkingDays } from "@/lib/store";
import { WorkingDay } from "@/lib/types";
import { useState } from "react";
import { ExitModalButton } from "./exit-modal-button";

const toTime = (minutes: number) =>
  `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`

const timeSlots = (from: number, to: number, step = 15) =>
  Array.from({ length: Math.floor((to - from) / step) + 1 }, (_, i) => toTime(from + i * step))

// Opening: 06:00–21:45, closing: 06:15–22:00 → every opening time has at least one later closing time
const OPEN_HOURS = timeSlots(6 * 60, 21 * 60 + 45)
const CLOSE_HOURS = timeSlots(6 * 60 + 15, 22 * 60)

const selectClass =
  "rounded-xl py-2 px-4 w-24 text-center text-main-black border-[0.5px] border-[#727377] bg-[#FFF] outline-none"

const floatingLabelClass =
  "before:absolute before:text-[9px] before:text-[#727377] before:font-normal before:p-px before:bg-white before:z-10 before:translate-x-[5px] before:translate-y-[-8px]"


export const BusinessOnboardingWorkingDaysEditModal = ({ day }: { day: WorkingDay }) => {
  const closeModal = useModalStore((store) => store.closeModal)
  const updateWorkingHours = useWorkingDays((store) => store.updateWorkingHours)
  const [selectedOpen, setSelectedOpen] = useState(day.open)
  const [selectedClose, setSelectedClose] = useState(day.close)

  const availableCloseHours = CLOSE_HOURS.filter((hour) => hour > selectedOpen)

  const handleOpenChange = (newOpen: string) => {
    setSelectedOpen(newOpen)
    // Closing must stay after opening – jump to the first valid slot
    if (selectedClose <= newOpen) {
      const firstLater = CLOSE_HOURS.find((hour) => hour > newOpen)
      if (firstLater) setSelectedClose(firstLater)
    }
  }

  const handleSave = () => {
    updateWorkingHours(day.dayOfWeek, selectedOpen, selectedClose)
    closeModal()
  }

  return (
    <div
      role="dialog"
      aria-labelledby="working-day-modal-title"
      className="w-[420px] max-w-[calc(100vw-2rem)] flex flex-col gap-8 px-4 pb-4 pt-6 bg-[#FFF] rounded-4xl"
    >
      {/*HEADER*/}
      <h2 id="working-day-modal-title" className="w-full text-main-black text-sm text-center font-medium">{day.dayOfWeek}</h2>

      {/*INPUTS*/}
      <div className="w-full px-2 flex justify-between items-center">
        <p className="w-full text-sm tracking-tight text-[#191919] font-normal">Godziny otwarcia</p>
        <div className="w-full flex flex-row justify-center gap-3">
          <div className={`before:content-['START'] ${floatingLabelClass}`}>
            <select
              id="openTime"
              aria-label="Godzina otwarcia"
              value={selectedOpen}
              onChange={(e) => handleOpenChange(e.target.value)}
              className={selectClass}
            >
              {OPEN_HOURS.map((hour) => (
                <option key={hour} value={hour}>{hour}</option>
              ))}
            </select>
          </div>

          <div className={`before:content-['KONIEC'] ${floatingLabelClass}`}>
            <select
              id="closeTime"
              aria-label="Godzina zamknięcia"
              value={selectedClose}
              onChange={(e) => setSelectedClose(e.target.value)}
              className={selectClass}
            >
              {availableCloseHours.map((hour) => (
                <option key={hour} value={hour}>{hour}</option>
              ))}
            </select>
          </div>
        </div>
      </div>
      
      {/*LOWER BUTTONS*/}
      <div className="w-full flex flex-row gap-2.5">
        <ExitModalButton/>

        <button 
          type="button"
          onClick={handleSave}
          className="w-full text-center justify-center py-2.5 bg-main-black rounded-2xl shadow-bnw-y-small hover:cursor-pointer hover:bg-[#222] active:scale-xs transition duration-75"
        >
          <p className="text-white">Zapisz</p>
        </button>
    </div>
  </div>
  );
}