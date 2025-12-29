"use client";

import { useState, lazy, Suspense } from "react";
import { PeriodSelector } from "@/components/reports/period-selector";
import { usePieChartData, useBarChartData } from "@/hooks/use-reports";

// T122: Dynamic imports cho charts để reduce bundle size
const PieChartComponent = lazy(() =>
  import("@/components/charts/pie-chart").then((mod) => ({
    default: mod.PieChartComponent,
  }))
);

const BarChartComponent = lazy(() =>
  import("@/components/charts/bar-chart").then((mod) => ({
    default: mod.BarChartComponent,
  }))
);

type Period = "today" | "week" | "month" | "all";

export default function ReportsPage() {
  const [period, setPeriod] = useState<Period>("month");
  const [chartMonths] = useState(6);

  const { data: pieData, isLoading: pieLoading } = usePieChartData(period);
  const { data: barData, isLoading: barLoading } = useBarChartData(chartMonths);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b sticky top-0 z-10">
        <div className="max-w-4xl mx-auto p-4">
          <h1 className="text-2xl font-bold">Báo cáo</h1>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto p-4 space-y-6">
        {/* Pie Chart Section */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="mb-4">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Chi tiêu theo danh mục
            </h2>
            <PeriodSelector value={period} onChange={setPeriod} />
          </div>

          {pieLoading ? (
            <div className="flex justify-center items-center h-64">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
            </div>
          ) : pieData && pieData.data.length > 0 ? (
            <Suspense
              fallback={
                <div className="flex justify-center items-center h-64">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
                </div>
              }
            >
              <PieChartComponent data={pieData.data} total={pieData.total} />
            </Suspense>
          ) : (
            // T126: Empty state
            <div className="text-center py-12 text-gray-500">
              <div className="text-4xl mb-4">📊</div>
              <p>Chưa có dữ liệu</p>
            </div>
          )}
        </div>

        {/* Bar Chart Section */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="mb-4">
            <h2 className="text-lg font-semibold text-gray-900">
              Thu nhập vs Chi tiêu (6 tháng gần nhất)
            </h2>
          </div>

          {barLoading ? (
            <div className="flex justify-center items-center h-64">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
            </div>
          ) : barData && barData.data.length > 0 ? (
            <Suspense
              fallback={
                <div className="flex justify-center items-center h-64">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
                </div>
              }
            >
              <BarChartComponent data={barData.data} />
            </Suspense>
          ) : (
            <div className="text-center py-12 text-gray-500">
              <div className="text-4xl mb-4">📊</div>
              <p>Chưa có dữ liệu</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
