import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";

type Period = "today" | "week" | "month" | "all";

interface SummaryResponse {
  totalBalance: string;
  periodIncome: string;
  periodExpense: string;
  period: Period;
  periodStart: string;
  periodEnd: string;
}

export function useDashboardSummary(period: Period = "month") {
  const query = useQuery({
    queryKey: ["dashboard-summary", period],
    queryFn: async () => {
      console.log("[useDashboardSummary] Fetching summary for period:", period);
      try {
        const response = await api.get<SummaryResponse>(
          `/reports/summary?period=${period}`
        );
        console.log("[useDashboardSummary] Response:", response.data);
        return response.data;
      } catch (error: any) {
        console.error(
          "[useDashboardSummary] Error:",
          error.response?.data || error.message
        );
        throw error;
      }
    },
    staleTime: 60 * 1000, // 1 minute
  });

  if (query.isError) {
    console.error("[useDashboardSummary] Query error:", query.error);
  }

  return query;
}

// T120: Pie Chart data hook
interface PieChartData {
  categoryId: string;
  categoryName: string;
  categoryIcon: string;
  categoryColor: string;
  amount: string;
  percentage: string;
}

interface PieChartResponse {
  data: PieChartData[];
  total: string;
  period: Period;
  periodStart: string;
  periodEnd: string;
}

export function usePieChartData(period: Period = "month") {
  return useQuery({
    queryKey: ["pie-chart", period],
    queryFn: async () => {
      const response = await api.get<PieChartResponse>(
        `/reports/pie-chart?period=${period}`
      );
      return response.data;
    },
    staleTime: 60 * 1000,
  });
}

// T121: Bar Chart data hook
interface BarChartData {
  month: string;
  income: string;
  expense: string;
  net: string;
}

interface BarChartResponse {
  data: BarChartData[];
  startDate: string;
  endDate: string;
}

export function useBarChartData(months: number = 6) {
  return useQuery({
    queryKey: ["bar-chart", months],
    queryFn: async () => {
      const response = await api.get<BarChartResponse>(
        `/reports/bar-chart?months=${months}`
      );
      return response.data;
    },
    staleTime: 60 * 1000,
  });
}
