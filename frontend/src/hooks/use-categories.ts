import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";
import type { Category } from "@/types/category";

export function useCategories(type?: "INCOME" | "EXPENSE") {
  return useQuery({
    queryKey: ["categories", type],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (type) {
        params.append("type", type);
      }
      const queryString = params.toString();
      const response = await api.get<Category[]>(
        `/categories${queryString ? `?${queryString}` : ""}`
      );
      return response.data;
    },
    staleTime: 5 * 60 * 1000, // 5 minutes - categories rarely change
  });
}

// T140: Category mutation hooks
type CategoryType = "INCOME" | "EXPENSE";

interface CreateCategoryData {
  name: string;
  icon: string;
  color: string;
  type: CategoryType;
}

export function useCreateCategory() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: CreateCategoryData) => {
      const response = await api.post<Category>("/categories", data);
      return response.data;
    },
    onSuccess: () => {
      // T145: Refresh category lists
      queryClient.invalidateQueries({ queryKey: ["categories"] });
    },
  });
}

export function useUpdateCategory() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      id,
      data,
    }: {
      id: string;
      data: Partial<CreateCategoryData>;
    }) => {
      const response = await api.patch<Category>(`/categories/${id}`, data);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["categories"] });
    },
  });
}

export function useDeleteCategory() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      await api.delete(`/categories/${id}`);
      return id;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["categories"] });
    },
  });
}
