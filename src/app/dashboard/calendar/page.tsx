import { DashboardCalendar } from "@/components/dashboard/calendar/desktop/DashboardCalendar";
import { DashboardCalendarMobile } from "@/components/dashboard/calendar/mobile/DashboardCalendarMobile";

export default function CalendarPage() {
  return (
    <div className="w-full h-full overflow-y-hidden">
      {/* MOBIEL VIEW */}
      <DashboardCalendarMobile/>

      {/* DESKTOP VIEW */}
      <DashboardCalendar/> 
    </div>
  );
}