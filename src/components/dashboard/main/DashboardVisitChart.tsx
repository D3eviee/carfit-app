'use client'
import { useState } from "react"
import { format } from "date-fns"
import { pl } from "date-fns/locale"
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"
import { cn } from "@/utils"
import { Error } from "@/components/error"
import { Spinner } from "@/components/spinner"
import { useVisitChartAppointments } from "@/lib/hooks/dashboard/useVisitChartAppointments"
import { DashboardSectionTitle } from "./DashboardSectionTitle"

type ChartRange = "w" | "m"

const RANGES: { value: ChartRange; label: string }[] = [
  { value: "w", label: "Tydzień" },
  { value: "m", label: "Miesiąc" },
]

export const DashboardVisitChart = () => {
  const [range, setRange] = useState<ChartRange>("w")
  const { data, status } = useVisitChartAppointments()

  if (status === "pending") return <Spinner />
  if (status === "error") return <Error />

  const chartData = range === "w" ? data.week : data.month
  const totalVisits = chartData.reduce((sum, day) => sum + day.visits, 0)
  const monthLabel = format(new Date(), "MMMM", { locale: pl })
  const barSize = range === "w" ? 25 : 5

  return (
    <section className="w-full lg:h-1/2 p-4 flex flex-col gap-4 ring-[0.5px] ring-[#D4D4D4] shadow-lg rounded-2xl">
      <div className="flex flex-col gap-4">
        <div className="flex flex-row justify-between items-center">
          <DashboardSectionTitle title="Wizyty" />

          {/* RANGE SELECTOR */}
          <div className="box-border flex bg-[#F2F2F7] border-black rounded-xl p-1">
            {RANGES.map((option) => (
              <button
                key={option.value}
                type="button"
                aria-label={option.label}
                aria-pressed={range === option.value}
                onClick={() => setRange(option.value)}
                className={cn(
                  "w-12 flex justify-center items-center rounded-lg text-sm hover:cursor-pointer",
                  range === option.value && "bg-[#FFF] font-medium"
                )}
              >
                {option.value.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        <div className="w-full flex flex-col gap-3">
          <div className="flex flex-row items-baseline gap-2">
            <p className="text-[#333] font-medium text-base">{range === "w" ? "Wizyt w tygodniu:" : "Wizyt w miesiącu:"}</p>
            <p className="text-black font-bold text-4xl">{totalVisits}</p>
          </div>

          <ResponsiveContainer width="100%" height={320}>
            <BarChart data={chartData} margin={{ top: 20, right: 10, left: 10, bottom: 0 }} className="w-full text-xs">
              <XAxis dataKey="day" padding={{ left: 10, right: 10 }} />
              <YAxis type="number" allowDecimals={false} />
              <Tooltip
                content={({ active, payload, label }) => {
                  if (!active || !payload?.length) return null
                  const visits = payload.find((item) => item.dataKey === "visits")?.value ?? 0
                  const cancelled = payload.find((item) => item.dataKey === "cancelled")?.value ?? 0

                  return (
                    <div style={{ backgroundColor: "white", padding: "12px", border: "1px solid #ccc", borderRadius: "6px" }}>
                      <p className="m-0 text-xs">{label} {range === "m" && monthLabel}</p>
                      <p className="m-0 text-xs">Zarezerwowanych: {visits}</p>
                      <p className="m-0 text-xs">Odwołanych: {cancelled}</p>
                    </div>
                  )
                }}
              />
              <Bar stackId={1} dataKey="visits" fill="#08F" barSize={barSize} />
              <Bar stackId={1} dataKey="cancelled" fill="#F95A59" barSize={barSize} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </section>
  )
}