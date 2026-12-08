import prisma from "./db";

// Same as markFinishedAppointments, for one client
export const markClientFinishedAppointments = (clientId: string) =>
  prisma.reservation.updateMany({
    where: { clientId, status: "reserved", reservationEnd: { lte: new Date() } },
    data: { status: "finished" },
  })