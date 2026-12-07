export const AppointmentsPriceCell = ({ charge }: { charge: number | string | null }) => {
  const price = Number(charge)
  return <p className="min-w-20 text-xs lg:text-sm">{Number.isFinite(price) ? `${price} PLN` : "—"}</p>
}