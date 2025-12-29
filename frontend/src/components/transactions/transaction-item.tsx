"use client";

import { Transaction } from "@/types/transaction";
import { format } from "date-fns";
import { vi } from "date-fns/locale";
import { useRouter } from "next/navigation";

interface TransactionItemProps {
  transaction: Transaction;
  onClick?: () => void;
}

export function TransactionItem({
  transaction,
  onClick,
}: TransactionItemProps) {
  const router = useRouter();
  const isIncome = transaction.type === "INCOME";
  const amountColor = isIncome ? "text-green-600" : "text-red-600";
  const amountPrefix = isIncome ? "+" : "-";

  // T082: Navigation to edit page
  const handleClick = () => {
    if (onClick) {
      onClick();
    } else {
      router.push(`/transactions/${transaction.id}`);
    }
  };

  return (
    <div
      className="flex items-center gap-3 p-3 hover:bg-gray-50 rounded-lg transition-colors cursor-pointer"
      onClick={handleClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          handleClick();
        }
      }}
    >
      {/* Category Icon with Color */}
      <div
        className="flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center text-2xl"
        style={{
          backgroundColor: `${transaction.category?.color || "#gray"}20`,
        }}
      >
        {transaction.category?.icon}
      </div>

      {/* Details */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <div className="font-medium text-gray-900">
            {transaction.category?.name}
          </div>
          {/* Category Color Pill */}
          <div
            className="w-2 h-2 rounded-full"
            style={{ backgroundColor: transaction.category?.color || "#gray" }}
          ></div>
        </div>
        {transaction.note && (
          <div className="text-sm text-gray-500 truncate">
            {transaction.note}
          </div>
        )}
        <div className="text-xs text-gray-400">
          {format(new Date(transaction.date), "dd MMM yyyy", { locale: vi })}
        </div>
      </div>

      {/* Amount */}
      <div className={`font-bold text-lg ${amountColor}`}>
        {amountPrefix}
        {Number(transaction.amount).toLocaleString("vi-VN")} ₫
      </div>
    </div>
  );
}
