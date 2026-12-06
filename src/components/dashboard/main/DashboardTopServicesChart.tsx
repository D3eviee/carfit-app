'use client'
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts"
import { Error } from "@/components/error"
import { Spinner } from "@/components/spinner"
import { useServicesChartAppointments } from "@/lib/hooks/dashboard/useServicesChartAppointments"
import { DashboardSectionTitle } from "./DashboardSectionTitle"

// One colour per slice (max 8 services)
const SLICE_COLORS = ["#FF383C", "#08F", "#34C759", "#FF9500", "#AF52DE", "#5AC8FA", "#FFCC00", "#8E8E93"]

export const DashboardTopServicesChart = () => {
  const { data, status } = useServicesChartAppointments()
  if (status === "pending") return <Spinner />
  if (status === "error") return <Error />

  return (
    <section className="w-full lg:h-1/2 p-4 flex flex-col gap-4 ring-[0.5px] ring-[#D4D4D4] shadow-lg rounded-2xl">
      <DashboardSectionTitle title="Najczęściej rezerwowane usługi" />

      {data.length === 0 ? (
        <p className="text-center py-30 text-[#363638] text-sm">Brak danych do wyświetlenia</p>
      ) : (
        <ResponsiveContainer width="100%" height={330} className="p-1 rounded-xl">
          <PieChart>
            <Pie data={data} nameKey="name" dataKey="count" cx="50%" cy="50%" outerRadius={100}>
              {data.map((entry, index) => (
                <Cell key={entry.name} fill={SLICE_COLORS[index % SLICE_COLORS.length]} />
              ))}
            </Pie>
            <Tooltip formatter={(value) => [`${value} rez.`, "Liczba"]} />
          </PieChart>
        </ResponsiveContainer>
      )}
    </section>
  )
}