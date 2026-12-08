'use client'
import { useBusinessCalendarNavigationStore } from "@/lib/store";
import { DashboardCalendarPrimaryCalendarTypeButton } from "./DashboardCalendarPrimaryCalendarTypeButton";
import { DashboardCalendarPrimaryWeekView } from "./DashboardCalendarPrimaryWeekView";
import { DashboardCalendarAddAppointmentButton } from "../DashboardCalendarAddAppointmentButton";
import { DashboardCalendarPrimaryDayView } from "./DashboardCalendarPrimaryDayView";

export const DashboardCalendarPrimary = () => {
  //ZUSTAND STORE FOR MANAGING TYPE OF CALENDAR
  const calendarType = useBusinessCalendarNavigationStore(store => store.calendarType)

  return (
    <div className="w-full h-full flex-col gap-3 overflow-hidden md:flex">
      {/* TOP MENU */}
      <div className="w-full flex flex-row items-center justify-between">
        <DashboardCalendarPrimaryCalendarTypeButton/>
        <DashboardCalendarAddAppointmentButton/>
      </div>
      {/* CALENDAR */}
      <div className="w-full h-full min-h-0 overflow-hidden">
        {calendarType == "week" &&  <DashboardCalendarPrimaryWeekView/>}
        {calendarType == "day" && <DashboardCalendarPrimaryDayView/> }
      </div>
    </div>
  );
}