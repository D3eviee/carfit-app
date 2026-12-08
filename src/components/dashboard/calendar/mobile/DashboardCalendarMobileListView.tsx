import { DashboardCalendarMobileEventList } from "./DashboardCalendarMobileEventList";
import { DashboardCalendarMobileMonth } from "./DashboardCalendarMobileMonth";

export const DashboardCalendarMobileListView = () => {
  return (
    <div className="h-full flex flex-col gap-2">
      <DashboardCalendarMobileMonth />
      <div className="grow min-h-0">
        <DashboardCalendarMobileEventList/>
      </div>
    </div>
  );
}