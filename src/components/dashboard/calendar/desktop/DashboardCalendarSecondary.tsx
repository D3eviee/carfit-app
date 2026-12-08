import { DashboardCalendarSecondaryAppointmentList } from "./DashboardCalendarSecondaryAppointmentList";
import { DashboardCalendarSecondaryMonthCalendar } from "./DashboardCalendarSecondaryMonthCalendar";

export const DashboardCalendarSecondary = () => {
  return (
    <div className="h-full flex flex-col gap-2">
      <DashboardCalendarSecondaryMonthCalendar />
      <div className="grow min-h-0">
        <DashboardCalendarSecondaryAppointmentList />
      </div>
    </div>
  );
}