import "server-only"
import prisma from "@/lib/db"

// Visits whose end has passed → "finished". Real UTC time
export const markFinishedAppointments = (businessId: string) =>
  prisma.reservation.updateMany({
    where: { businessId, status: "reserved", reservationEnd: { lte: new Date() } },
    data: { status: "finished" },
  })