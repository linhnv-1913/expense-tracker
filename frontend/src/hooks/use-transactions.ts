import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";
import type { Transaction, TransactionType } from "@/types/transaction";

interface CreateTransactionData {
  type: TransactionType;
  amount: number;
  categoryId: string;
  date: Date;
  note?: string;
}

export function useCreateTransaction() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: CreateTransactionData) => {
      const response = await api.post<Transaction>("/transactions", {
        ...data,
        date: data.date.toISOString(),
      });
      return response.data;
    },
    onMutate: async (newTransaction) => {
      // Cancel outgoing refetches
      await queryClient.cancelQueries({ queryKey: ["recent-transactions"] });

      // Snapshot previous value
      const previousTransactions = queryClient.getQueryData([
        "recent-transactions",
        5,
      ]);

      // Optimistically update to the new value
      queryClient.setQueryData<Transaction[]>(
        ["recent-transactions", 5],
        (old = []) => {
          const optimisticTransaction: Transaction = {
            id: `temp-${Date.now()}`,
            userId: "temp",
            type: newTransaction.type,
            amount: newTransaction.amount,
            categoryId: newTransaction.categoryId,
            date: newTransaction.date.toISOString(),
            note: newTransaction.note,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            category: {
              id: newTransaction.categoryId,
              name: "Đang lưu...",
              icon: "⏳",
              color: "#gray",
              type: newTransaction.type,
              userId: undefined,
              isDefault: false,
              createdAt: "",
              updatedAt: "",
            },
          };
          return [optimisticTransaction, ...old];
        }
      );

      // Return context with snapshot
      return { previousTransactions };
    },
    onError: (err, newTransaction, context) => {
      // Rollback on error
      if (context?.previousTransactions) {
        queryClient.setQueryData(
          ["recent-transactions", 5],
          context.previousTransactions
        );
      }
    },
    onSuccess: () => {
      // Invalidate and refetch relevant queries
      queryClient.invalidateQueries({ queryKey: ["transactions"] });
      queryClient.invalidateQueries({ queryKey: ["dashboard"] });
      queryClient.invalidateQueries({ queryKey: ["recent-transactions"] });
    },
  });
}

export function useRecentTransactions(limit: number = 5) {
  return useQuery({
    queryKey: ["recent-transactions", limit],
    queryFn: async () => {
      const response = await api.get<Transaction[]>(
        `/transactions/recent?limit=${limit}`
      );
      return response.data;
    },
  });
}

// T076, T077: useUpdateTransaction hook với optimistic update
export function useUpdateTransaction() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      id,
      data,
    }: {
      id: string;
      data: Partial<CreateTransactionData>;
    }) => {
      const response = await api.patch<Transaction>(
        `/transactions/${id}`,
        data.date ? { ...data, date: data.date.toISOString() } : data
      );
      return response.data;
    },
    onMutate: async ({ id, data }) => {
      // Cancel outgoing refetches
      await queryClient.cancelQueries({ queryKey: ["transactions"] });
      await queryClient.cancelQueries({ queryKey: ["transaction", id] });

      // Snapshot previous value
      const previousTransaction = queryClient.getQueryData(["transaction", id]);

      // Optimistically update transaction
      queryClient.setQueryData<Transaction>(["transaction", id], (old) => {
        if (!old) return old;
        return {
          ...old,
          ...data,
          date: data.date ? data.date.toISOString() : old.date,
        };
      });

      return { previousTransaction };
    },
    onError: (err, { id }, context) => {
      // Rollback on error
      if (context?.previousTransaction) {
        queryClient.setQueryData(
          ["transaction", id],
          context.previousTransaction
        );
      }
    },
    onSuccess: () => {
      // T084: Invalidate queries sau update
      queryClient.invalidateQueries({ queryKey: ["transactions"] });
      queryClient.invalidateQueries({ queryKey: ["dashboard"] });
      queryClient.invalidateQueries({ queryKey: ["recent-transactions"] });
    },
  });
}

// T078: useDeleteTransaction hook
export function useDeleteTransaction() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      await api.delete(`/transactions/${id}`);
      return id;
    },
    onSuccess: () => {
      // T084: Invalidate queries sau delete để refresh Dashboard và list
      queryClient.invalidateQueries({ queryKey: ["transactions"] });
      queryClient.invalidateQueries({ queryKey: ["dashboard"] });
      queryClient.invalidateQueries({ queryKey: ["recent-transactions"] });
    },
  });
}

// Hook để fetch single transaction cho edit page
export function useTransaction(id: string) {
  return useQuery({
    queryKey: ["transaction", id],
    queryFn: async () => {
      const response = await api.get<Transaction>(`/transactions/${id}`);
      return response.data;
    },
    enabled: !!id,
  });
}

// T095: useTransactions hook với filter parameters
interface TransactionsFilters {
  startDate?: Date;
  endDate?: Date;
  type?: TransactionType;
  categoryId?: string;
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
  search?: string; // T106: Add search parameter
}

interface TransactionsResponse {
  data: Transaction[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

export function useTransactions(filters: TransactionsFilters = {}) {
  const {
    startDate,
    endDate,
    type,
    categoryId,
    page = 1,
    limit = 20,
    sortBy = "date",
    sortOrder = "desc",
    search, // T106: Include search in filters
  } = filters;

  return useQuery({
    queryKey: ["transactions", filters],
    queryFn: async () => {
      const params = new URLSearchParams();

      if (startDate) {
        params.append("startDate", startDate.toISOString());
      }
      if (endDate) {
        params.append("endDate", endDate.toISOString());
      }
      if (type) {
        params.append("type", type);
      }
      if (categoryId) {
        params.append("categoryId", categoryId);
      }
      if (search) {
        params.append("search", search);
      }
      params.append("page", page.toString());
      params.append("limit", limit.toString());
      params.append("sortBy", sortBy);
      params.append("sortOrder", sortOrder);

      const response = await api.get<TransactionsResponse>(
        `/transactions?${params.toString()}`
      );
      return response.data;
    },
  });
}
