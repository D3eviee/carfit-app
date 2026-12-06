import { useQuery } from "@tanstack/react-query";
import { getTodayAppointments } from "@/app/dashboard/actions";

export const useTodayAppointments = () => {
  return useQuery({
    queryKey: ["dashboard-today-appointments"],
    queryFn: async () => {
      const response = await getTodayAppointments();
      if (!response.success) throw new Error(response.message)
      return response.data;
    },
    staleTime: 1000 * 60 * 5,
    refetchInterval: 1000 * 60 * 5, 
  });
}