"use client";

import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import { TransactionForm } from "@/components/transactions/transaction-form";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import {
  useTransaction,
  useUpdateTransaction,
  useDeleteTransaction,
} from "@/hooks/use-transactions";
import type { TransactionFormData } from "@/lib/validations";
import { TransactionType } from "@/types/transaction";
import { toast } from "sonner";

export default function EditTransactionPage() {
  const params = useParams();
  const router = useRouter();
  const transactionId = params.id as string;

  const [showDeleteDialog, setShowDeleteDialog] = useState(false);

  // T076: Fetch transaction data
  const { data: transaction, isLoading: loadingTransaction } =
    useTransaction(transactionId);

  // T077: Update transaction hook
  const updateMutation = useUpdateTransaction();

  // T078: Delete transaction hook
  const deleteMutation = useDeleteTransaction();

  const handleSubmit = async (data: TransactionFormData) => {
    try {
      await updateMutation.mutateAsync({
        id: transactionId,
        data: {
          type: data.type as TransactionType,
          amount: data.amount,
          categoryId: data.categoryId,
          date: data.date,
          note: data.note,
        },
      });

      // T083: Toast notification
      toast.success("Đã cập nhật giao dịch");

      // Navigate back
      router.push("/dashboard");
    } catch {
      toast.error("Không thể cập nhật giao dịch");
    }
  };

  const handleDelete = async () => {
    try {
      await deleteMutation.mutateAsync(transactionId);

      // T083: Toast notification
      toast.success("Đã xóa giao dịch");

      // Navigate back
      router.push("/dashboard");
    } catch {
      toast.error("Không thể xóa giao dịch");
    }
  };

  if (loadingTransaction) {
    return (
      <div className="min-h-screen bg-gray-50 p-4">
        <div className="max-w-2xl mx-auto">
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!transaction) {
    return (
      <div className="min-h-screen bg-gray-50 p-4">
        <div className="max-w-2xl mx-auto">
          <div className="text-center py-12">
            <p className="text-gray-500">Không tìm thấy giao dịch</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="min-h-screen bg-gray-50 p-4">
        <div className="max-w-2xl mx-auto">
          {/* Header */}
          <div className="mb-6">
            <button
              onClick={() => router.back()}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4"
            >
              <svg
                className="w-5 h-5"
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
              Quay lại
            </button>
            <h1 className="text-2xl font-bold">Sửa giao dịch</h1>
          </div>

          {/* Form */}
          <div className="bg-white rounded-lg shadow-sm p-6 mb-4">
            <TransactionForm
              onSubmit={handleSubmit}
              defaultValues={{
                type: transaction.type as TransactionFormData["type"],
                amount: transaction.amount,
                categoryId: transaction.categoryId,
                date: new Date(transaction.date),
                note: transaction.note || "",
              }}
              isLoading={updateMutation.isPending}
            />
          </div>

          {/* T080: Delete Button */}
          <button
            onClick={() => setShowDeleteDialog(true)}
            className="w-full py-3 bg-red-500 text-white font-medium rounded-lg hover:bg-red-600 transition-colors"
            disabled={deleteMutation.isPending}
          >
            {deleteMutation.isPending ? "Đang xóa..." : "Xóa giao dịch"}
          </button>
        </div>
      </div>

      {/* T081: Confirmation Dialog */}
      <ConfirmDialog
        open={showDeleteDialog}
        onOpenChange={setShowDeleteDialog}
        title="Xác nhận xóa"
        description="Bạn có chắc chắn muốn xóa giao dịch này? Hành động này không thể hoàn tác."
        confirmText="Xóa"
        cancelText="Hủy"
        onConfirm={handleDelete}
        variant="destructive"
      />
    </>
  );
}
