"use client";

import { useState } from "react";
import Link from "next/link";
import { useRecentTransactions } from "@/hooks/use-transactions";
import { useDashboardSummary } from "@/hooks/use-reports";
import { BalanceCard } from "@/components/dashboard/balance-card";
import { SummaryCards } from "@/components/dashboard/summary-cards";
import { RecentTransactions } from "@/components/dashboard/recent-transactions";

type Period = "today" | "week" | "month" | "all";

export default function DashboardPage() {
  const [period, setPeriod] = useState<Period>("month");
  const {
    data: summary,
    isLoading: summaryLoading,
    refetch: refetchSummary,
  } = useDashboardSummary(period);
  const { data: transactions = [], isLoading: transactionsLoading } =
    useRecentTransactions(5);

  console.log("[Dashboard] Current period:", period);
  console.log("[Dashboard] Summary data:", summary);
  console.log("[Dashboard] Summary loading:", summaryLoading);

  // Refetch summary when period changes
  const handlePeriodChange = (newPeriod: Period) => {
    console.log("[Dashboard] Period changed to:", newPeriod);
    setPeriod(newPeriod);
  };

  const tabs = [
    { value: "today" as Period, label: "Hôm nay" },
    { value: "week" as Period, label: "Tuần này" },
    { value: "month" as Period, label: "Tháng này" },
    { value: "all" as Period, label: "Tất cả" },
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-4 pb-20">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <h1 className="text-3xl font-bold">Dashboard</h1>

        {/* Time Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2">
          <div className="flex gap-2 flex-1 overflow-x-auto">
            {tabs.map((tab) => (
              <button
                key={tab.value}
                onClick={() => handlePeriodChange(tab.value)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors whitespace-nowrap ${
                  period === tab.value
                    ? "bg-blue-500 text-white"
                    : "bg-white text-gray-700 hover:bg-gray-100"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Add Transaction Button */}
          <Link
            href="/transactions/new"
            className="flex-shrink-0 bg-blue-600 hover:bg-blue-700 text-white rounded-lg p-2 transition-colors"
            title="Thêm giao dịch"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 4v16m8-8H4"
              />
            </svg>
          </Link>
        </div>

        {/* Balance Card */}
        <BalanceCard
          balance={Number(summary?.totalBalance || 0)}
          isLoading={summaryLoading}
        />

        {/* Income/Expense Summary */}
        <SummaryCards
          income={Number(summary?.periodIncome || 0)}
          expense={Number(summary?.periodExpense || 0)}
          isLoading={summaryLoading}
        />

        {/* Recent Transactions */}
        <RecentTransactions
          transactions={transactions}
          isLoading={transactionsLoading}
        />
      </div>
    </div>
  );
}
