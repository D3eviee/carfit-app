import { useQuery } from "@tanstack/react-query";
import { getWorkingTimeDataForNewAppointment } from "@/actions/actions";

export const useBusienessWorkingHours = () => {
  return useQuery({
    queryKey: ["getWorkingHoursData"],
    queryFn: async () => {
      const response = await getWorkingTimeDataForNewAppointment();
      if (!response.success) return
      return response.data;
    },
  });
}