export const AppointmentsNameCell = ({ name }: { name: string | null }) => {
  return <p className="min-w-32 text-xs px-1 lg:text-sm">{name || "—"}</p>
}