'use client'
import { DashboardReservationList }  from "@/components/dashboard/main/DashboardReservationList";
import { DashboardVisitChart } from "@/components/dashboard/main/DashboardVisitChart";
import { Spinner } from "@/components/spinner";
import { Error } from "@/components/error";
import { useTodayAppointments } from "@/lib/hooks/dashboard/useTodayAppointments";

export default function DashboardPage() {
  const { data: todayAppointments, status } = useTodayAppointments()
  if (status === "pending") return <Spinner />
  if (status === "error") return <Error />

  return (
    <div className="w-full h-full flex flex-col gap-4 lg:flex-row">
      <DashboardReservationList reservations={todayAppointments} />

      <div className="w-full flex flex-col gap-5 h-full">
        <DashboardVisitChart />
        {/* <DashboardTopServicesChart/> */}
      </div>
    </div>
  );
}