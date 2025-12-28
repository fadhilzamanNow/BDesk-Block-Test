import { dashboardApi } from "@/api/endpoints/dashboardApi";
import { useQuery } from "@tanstack/react-query";

export const useTimeSeries = (symbol = "IBM") => {
  return useQuery({
    queryKey: ["timeSeries", symbol],
    queryFn: () => dashboardApi.getTimeSeries(symbol),
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
};
