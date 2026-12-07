'use client'
import { useState } from "react"
import { ColumnFiltersState, createColumnHelper, flexRender, getCoreRowModel, getFilteredRowModel, getPaginationRowModel, useReactTable } from "@tanstack/react-table"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Spinner } from "@/components/spinner"
import { Error } from "@/components/error"
import { useModalStore } from "@/lib/store"
import { useTableAppointments } from "@/lib/hooks/dashboard/useTableAppointments"
import { DashboardAppointmentDetailsModal } from "@/components/modals/dashboard/appointment-details/DashboardAppointmentDetailsModal"
import { AppointmentsTableFilters } from "@/components/dashboard/appointments/AppointmentsTableFilters"
import { AppointmentTableRow } from "@/actions/dashboard/appointments/actions"
import { AppointmentsNameCell } from "./AppointmentsNameCell"
import { AppointmentsPhoneCell } from "./AppointmentsPhoneCell"
import { AppointmentsDateCell } from "./AppointmentsDateCell"
import { AppointmentsPriceCell } from "./AppointmentsPriceCell"
import { AppointmentsStatusCell } from "./AppointmentsStatusCell"

const column = createColumnHelper<AppointmentTableRow>()

// Outside the component → created once, not on every render
const COLUMNS = [
  column.accessor("clientName", { header: "Imię i nazwisko", cell: (info) => <AppointmentsNameCell name={info.getValue()} /> }),
  column.accessor("clientPhone", { header: "Telefon", cell: (info) => <AppointmentsPhoneCell phone={info.getValue()} /> }),
  column.accessor("reservationStart", { header: "Data", cell: (info) => <AppointmentsDateCell date={info.getValue()} /> }),
  column.accessor("charge", { header: "Koszt", cell: (info) => <AppointmentsPriceCell charge={info.getValue()} /> }),
  column.accessor("status", { header: "Status", cell: (info) => <AppointmentsStatusCell status={info.getValue()} /> }),
]

const pagerButtonClass = "text-xs px-3 py-1 bg-gray-300 text-black rounded disabled:opacity-50"

export const AppointmentsTable = () => {
  const openModal = useModalStore((store) => store.openModal)
  const { data: appointments, status } = useTableAppointments()
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])

  const table = useReactTable({
    data: appointments ?? [],
    columns: COLUMNS,
    state: { columnFilters },
    onColumnFiltersChange: setColumnFilters,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  })

  if (status === "pending") return <Spinner />
  if (status === "error") return <Error />

  const rows = table.getRowModel().rows
  const openDetails = (row: AppointmentTableRow) => openModal(<DashboardAppointmentDetailsModal appointmentData={row} />)

  return (
    <div className="w-full h-full relative flex flex-col gap-3 overflow-hidden">
      {/* SEARCH AND FILTERS */}
      <AppointmentsTableFilters columnFilters={columnFilters} setColumnFilters={setColumnFilters} />

      {/* TABLE */}
      <div className="w-full h-full overflow-auto">
        <table className="w-full h-fit border-[0.5px] border-[#D4D4D4]">
          <thead>
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id} className="bg-[#F2F2F7] text-[#2B2B2B] font-medium text-xs lg:text-sm">
                {headerGroup.headers.map((header) => (
                  <th key={header.id} scope="col" className="text-left border-l-[0.5px] border-l-[#D4D4D4] first-of-type:border-l-0">
                    <div className="px-3 p-2 lg:px-3 lg:py-1.5">{flexRender(header.column.columnDef.header, header.getContext())}</div>
                  </th>
                ))}
              </tr>
            ))}
          </thead>

          <tbody>
            {rows.length === 0 ? (
              <tr>
                <td colSpan={COLUMNS.length} className="px-3 py-6 text-center text-sm text-[#555]">
                  Brak wizyt
                </td>
              </tr>
            ) : (
              rows.map((row) => (
                <tr
                  key={row.id}
                  tabIndex={0}
                  aria-label={`Szczegóły wizyty: ${row.original.clientName}`}
                  className="even:bg-[#F2F2F7] focus-visible:outline-2 focus-visible:outline-[#D4D4D4]"
                  onClick={() => openDetails(row.original)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault()
                      openDetails(row.original)
                    }
                  }}
                >
                  {row.getVisibleCells().map((cell) => (
                    <td key={cell.id}>
                      <div className="px-2 p-2.5 lg:px-3 lg:py-1.5 text-[#191919]">{flexRender(cell.column.columnDef.cell, cell.getContext())}</div>
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* TABLE PAGES */}
      <nav aria-label="Strony tabeli" className="w-full absolute bottom-10 left-5 flex items-center justify-start gap-1">
        <div className="flex flex-row gap-3">
          <button type="button" aria-label="Poprzednia strona" onClick={() => table.previousPage()} disabled={!table.getCanPreviousPage()} className={pagerButtonClass}>
            <ChevronLeft aria-hidden />
          </button>
          <button type="button" aria-label="Następna strona" onClick={() => table.nextPage()} disabled={!table.getCanNextPage()} className={pagerButtonClass}>
            <ChevronRight aria-hidden />
          </button>
        </div>
        <p className="text-xs text-[#333] font-light ml-2">
          {`Strona ${table.getState().pagination.pageIndex + 1} z ${Math.max(table.getPageCount(), 1)}`}
        </p>
      </nav>
    </div>
  )
}