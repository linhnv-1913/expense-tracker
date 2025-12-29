"use client";

interface BalanceCardProps {
  balance: number;
  isLoading?: boolean;
}

export function BalanceCard({ balance, isLoading }: BalanceCardProps) {
  if (isLoading) {
    return (
      <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-6 text-white shadow-lg">
        <div className="animate-pulse">
          <div className="h-4 bg-white/20 rounded w-24 mb-3"></div>
          <div className="h-10 bg-white/20 rounded w-48"></div>
        </div>
      </div>
    );
  }

  const isPositive = balance >= 0;

  return (
    <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-6 text-white shadow-lg">
      <div className="text-sm opacity-90 mb-2">Tổng số dư</div>
      <div className={`text-3xl font-bold ${isPositive ? "" : "text-red-200"}`}>
        {balance >= 0 ? "+" : ""}
        {balance.toLocaleString("vi-VN")} ₫
      </div>
    </div>
  );
}
