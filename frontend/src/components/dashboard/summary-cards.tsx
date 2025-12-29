"use client";

interface SummaryCardsProps {
  income: number;
  expense: number;
  isLoading?: boolean;
}

export function SummaryCards({
  income,
  expense,
  isLoading,
}: SummaryCardsProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white rounded-xl p-4 shadow">
          <div className="animate-pulse">
            <div className="h-3 bg-gray-200 rounded w-16 mb-2"></div>
            <div className="h-8 bg-gray-200 rounded w-24"></div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-4 shadow">
          <div className="animate-pulse">
            <div className="h-3 bg-gray-200 rounded w-16 mb-2"></div>
            <div className="h-8 bg-gray-200 rounded w-24"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-4">
      {/* Income Card */}
      <div className="bg-white rounded-xl p-4 shadow">
        <div className="flex items-center gap-2 mb-2">
          <div className="text-2xl">💰</div>
          <div className="text-sm text-gray-600">Thu nhập</div>
        </div>
        <div className="text-xl font-bold text-green-600">
          +{income.toLocaleString("vi-VN")} ₫
        </div>
      </div>

      {/* Expense Card */}
      <div className="bg-white rounded-xl p-4 shadow">
        <div className="flex items-center gap-2 mb-2">
          <div className="text-2xl">💸</div>
          <div className="text-sm text-gray-600">Chi tiêu</div>
        </div>
        <div className="text-xl font-bold text-red-600">
          -{expense.toLocaleString("vi-VN")} ₫
        </div>
      </div>
    </div>
  );
}
