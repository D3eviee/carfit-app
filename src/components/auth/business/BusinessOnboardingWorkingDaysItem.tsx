'use client'
import { Edit } from "lucide-react";
import { useModalStore, useWorkingDays } from "@/lib/store";
import { WorkingDay } from "@/lib/types";
import { BusinessOnboardingWorkingDaysEditModal } from "@/components/modals/BusinessOnboardingWorkingDaysEditModal";

export const BusinessOnboardingWorkingDaysItem = ({ day }: { day: WorkingDay }) => {
  const updateIsOpen = useWorkingDays((store) => store.updateIsOpen)
  const openModal = useModalStore((store) => store.openModal)

  return (
    <div className="h-12 flex flex-row items-center px-3 rounded-xl bg-[#F6F7FB] border-[0.5px] border-[#D4D4D4]">
      <label className="w-full flex flex-row items-center gap-3">
        <input 
          type="checkbox" 
          defaultChecked={day.isOpen} 
          onChange={(e) => updateIsOpen(day.dayOfWeek, e.target.checked)}
        />
        <span className="font-normal text-main-black text-sm">{day.dayOfWeek}</span>
      </label>
      
      <div className="w-full flex flex-row items-center gap-10">
        <p className="w-full text-right text-sm text-main-black font-light">{day.isOpen ? `${day.open} - ${day.close}` : "Nieczynne"}</p>
        {day.isOpen && 
          <button
            type="button"
            aria-label={`Edytuj godziny: ${day.dayOfWeek}`}
            onClick={() => openModal(<BusinessOnboardingWorkingDaysEditModal day={day} />)}
            className="hover:cursor-pointer"
          >
            <Edit color="#333" strokeWidth={1} size={27} />
          </button>
        }
      </div>
    </div>
  );
};