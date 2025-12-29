"use client";

import { useRouter } from "next/navigation";
import { TransactionForm } from "@/components/transactions/transaction-form";
import { useCreateTransaction } from "@/hooks/use-transactions";
import { toast } from "sonner";
import type { TransactionFormData } from "@/lib/validations";
import { TransactionType } from "@/types/transaction";

export default function NewTransactionPage() {
  const router = useRouter();
  const createTransaction = useCreateTransaction();

  const handleSubmit = async (data: TransactionFormData) => {
    try {
      await createTransaction.mutateAsync({
        ...data,
        type: data.type as TransactionType,
      });
      toast.success("Đã thêm giao dịch thành công!", {
        description: `${
          data.type === "INCOME" ? "+" : "-"
        }${data.amount.toLocaleString("vi-VN")} ₫`,
      });
      router.push("/dashboard");
    } catch (error: unknown) {
      toast.error("Không thể thêm giao dịch", {
        description:
          error instanceof Error ? error.message : "Vui lòng thử lại sau",
      });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-6">
          <button
            onClick={() => router.back()}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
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
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>
          <h1 className="text-2xl font-bold">Thêm giao dịch</h1>
        </div>

        {/* Form */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <TransactionForm
            onSubmit={handleSubmit}
            isLoading={createTransaction.isPending}
          />
        </div>
      </div>
    </div>
  );
}
