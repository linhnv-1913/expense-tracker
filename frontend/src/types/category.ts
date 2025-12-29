export interface Category {
  id: string;
  name: string;
  icon: string;
  color: string;
  type: "INCOME" | "EXPENSE";
  isDefault: boolean;
  userId?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CategoryListParams {
  type?: "INCOME" | "EXPENSE";
}
