import { Dispatch, SetStateAction } from "react"
import { ColumnFiltersState } from "@tanstack/react-table"

type AppointmentsTableFiltersProps = {
  columnFilters: ColumnFiltersState
  setColumnFilters: Dispatch<SetStateAction<ColumnFiltersState>>
}

export const AppointmentsTableFilters = ({ columnFilters, setColumnFilters }: AppointmentsTableFiltersProps) => {
  const clientName = String(columnFilters.find((filter) => filter.id === "clientName")?.value ?? "")

  const onFilterChange = (id: string, value: string) =>
    setColumnFilters((prev) => prev.filter((filter) => filter.id !== id).concat([{ id, value }]))

  return (
    <div className="flex flex-row gap-3 items-center">
      <input
        id="search"
        type="search"
        aria-label="Szukaj po imieniu i nazwisku"
        value={clientName}
        placeholder="Imię i nazwisko"
        onChange={(e) => onFilterChange("clientName", e.target.value)}
        className="max-w-72 w-full bg-[#F6F7FB] px-2 py-1.5 text-base text-main-black rounded-xl border outline-none border-transparent focus:border-[#CCC]"
      />
    </div>
  )
}