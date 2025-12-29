"use client";

import { Transaction } from "@/types/transaction";
import { TransactionItem } from "../transactions/transaction-item";

interface RecentTransactionsProps {
  transactions: Transaction[];
  isLoading?: boolean;
}

export function RecentTransactions({
  transactions,
  isLoading,
}: RecentTransactionsProps) {
  if (isLoading) {
    return (
      <div className="bg-white rounded-xl p-4 shadow">
        <h2 className="text-lg font-bold mb-4">Giao dịch gần đây</h2>
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="flex items-center gap-3 p-3">
              <div className="animate-pulse flex-1 space-y-2">
                <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                <div className="h-3 bg-gray-200 rounded w-1/2"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (transactions.length === 0) {
    return (
      <div className="bg-white rounded-xl p-8 shadow text-center">
        <div className="text-4xl mb-2">📭</div>
        <h2 className="text-lg font-bold mb-2">Chưa có giao dịch nào</h2>
        <p className="text-gray-500 text-sm">
          Bắt đầu thêm giao dịch để theo dõi chi tiêu
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl p-4 shadow">
      <h2 className="text-lg font-bold mb-4">Giao dịch gần đây</h2>
      <div className="space-y-1">
        {transactions.map((transaction) => (
          <TransactionItem key={transaction.id} transaction={transaction} />
        ))}
      </div>
    </div>
  );
}
