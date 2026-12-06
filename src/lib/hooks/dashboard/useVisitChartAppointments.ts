import { useQuery } from "@tanstack/react-query";
import { getVisitChartData } from "@/app/dashboard/actions";

export const useVisitChartAppointments = () => {
  return useQuery({
    queryKey: ["dashboard-visit-chart"],
    queryFn: async () => {
      const response = await getVisitChartData();
      if (!response.success) throw new Error(response.message)
      return response.data;
    },
    refetchInterval: 1000 * 60 * 15, 
  });
}