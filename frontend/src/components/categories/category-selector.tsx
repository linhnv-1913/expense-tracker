"use client";

import { TransactionType } from "@/types/transaction";
import type { Category } from "@/types/category";

interface CategorySelectorProps {
  categories: Category[];
  selectedId?: string;
  transactionType: TransactionType;
  onSelect: (categoryId: string) => void;
}

export function CategorySelector({
  categories,
  selectedId,
  transactionType,
  onSelect,
}: CategorySelectorProps) {
  // Filter categories by transaction type
  const filteredCategories = categories.filter(
    (cat) => cat.type === transactionType
  );

  return (
    <div className="grid grid-cols-4 gap-3">
      {filteredCategories.map((category) => (
        <button
          key={category.id}
          type="button"
          onClick={() => onSelect(category.id)}
          className={`flex flex-col items-center gap-2 p-3 rounded-lg border-2 transition-all ${
            selectedId === category.id
              ? "border-blue-500 bg-blue-50"
              : "border-gray-200 hover:border-gray-300"
          }`}
        >
          <div className="text-3xl">{category.icon}</div>
          <div className="text-xs font-medium text-center">{category.name}</div>
        </button>
      ))}
    </div>
  );
}
