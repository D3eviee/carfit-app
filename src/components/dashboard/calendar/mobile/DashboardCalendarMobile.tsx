'use client'
import { useDashboardMobileCalendarTypeStore } from "@/lib/store";
import { DashboardCalendarMobileDayView } from "./DashboardCalendarMobileDayView";
import { DashboardCalendarMobileListView } from "./DashboardCalendarMobileListView";
import { DashboardCalendarMobileType } from "./DashboardCalendarMobileType";
import { DashboardCalendarAddAppointmentButton } from "../DashboardCalendarAddAppointmentButton";

export const DashboardCalendarMobile = () => {
  // ZUSTAND STORE FOR MANAGING CALENDAR TYPE 
  const mobileCalendarType = useDashboardMobileCalendarTypeStore(store => store.mobileCalendarType)

  return (
    <div className="w-full h-full flex flex-col gap-4 overflow-hidden lg:hidden">
      {/* TOP MENU */}
      <div className="w-full flex flex-row items-center justify-between">
        <DashboardCalendarMobileType/>
        <DashboardCalendarAddAppointmentButton/>
      </div>

      <div className="w-full h-full min-h-0 overflow-hidden">
        {mobileCalendarType == "list" && <DashboardCalendarMobileListView/> }
        {mobileCalendarType == "single-day" && <DashboardCalendarMobileDayView/> }
      </div>
    </div>
  );
}