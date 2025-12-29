"use client";

import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { transactionSchema, type TransactionFormData } from "@/lib/validations";
import { TransactionType } from "@/types/transaction";
import { DatePicker } from "@/components/ui/date-picker";
import { useCategories } from "@/hooks/use-categories";

interface TransactionFormProps {
  onSubmit: (data: TransactionFormData) => void;
  defaultValues?: Partial<TransactionFormData>;
  isLoading?: boolean;
}

export function TransactionForm({
  onSubmit,
  defaultValues,
  isLoading,
}: TransactionFormProps) {
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    control,
    formState: { errors },
  } = useForm<TransactionFormData>({
    resolver: zodResolver(transactionSchema),
    defaultValues: {
      type: TransactionType.EXPENSE,
      date: new Date(),
      amount: 0,
      ...defaultValues,
    },
  });

  const transactionType = watch("type");
  const selectedCategory = watch("categoryId");

  // Map TransactionType to CategoryType
  const categoryType =
    transactionType === TransactionType.INCOME ? "INCOME" : "EXPENSE";

  const { data: categories = [], isLoading: categoriesLoading } =
    useCategories(categoryType);

  // Format number with comma separator
  const formatNumberWithComma = (num: number): string => {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  };

  // Handle amount input with auto-formatting
  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawValue = e.target.value.replace(/[^\d]/g, "");

    if (rawValue === "" || /^\d+$/.test(rawValue)) {
      const numValue = rawValue === "" ? 0 : parseInt(rawValue, 10);
      setValue("amount", numValue, { shouldValidate: true });

      // Format display with comma separators
      const formattedDisplay = formatNumberWithComma(numValue);
      e.target.value = formattedDisplay;
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* Transaction Type Toggle */}
      <div className="grid grid-cols-2 gap-4">
        <button
          type="button"
          onClick={() => {
            setValue("type", TransactionType.EXPENSE);
            setValue("categoryId", "");
          }}
          className={`p-4 rounded-lg border-2 transition-colors ${
            transactionType === TransactionType.EXPENSE
              ? "border-red-500 bg-red-50"
              : "border-gray-200"
          }`}
        >
          <div className="text-2xl mb-2">💸</div>
          <div className="font-medium">Chi tiêu</div>
        </button>
        <button
          type="button"
          onClick={() => {
            setValue("type", TransactionType.INCOME);
            setValue("categoryId", "");
          }}
          className={`p-4 rounded-lg border-2 transition-colors ${
            transactionType === TransactionType.INCOME
              ? "border-green-500 bg-green-50"
              : "border-gray-200"
          }`}
        >
          <div className="text-2xl mb-2">💰</div>
          <div className="font-medium">Thu nhập</div>
        </button>
      </div>

      {/* Amount Input */}
      <div>
        <label className="block text-sm font-medium mb-2">
          Số tiền <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          inputMode="decimal"
          {...register("amount", { valueAsNumber: true })}
          onChange={handleAmountChange}
          onFocus={(e) => {
            const numValue = watch("amount");
            e.target.value = numValue ? String(numValue) : "";
          }}
          onBlur={(e) => {
            const numValue = watch("amount");
            if (numValue) {
              e.target.value = formatNumberWithComma(numValue);
            }
          }}
          className="w-full px-4 py-3 text-2xl font-bold border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="0"
          disabled={isLoading}
        />
        {errors.amount && (
          <p className="mt-1 text-sm text-red-500">{errors.amount.message}</p>
        )}
      </div>

      {/* Category Selector */}
      <div>
        <label className="block text-sm font-medium mb-2">
          Danh mục <span className="text-red-500">*</span>
        </label>
        {categoriesLoading ? (
          <div className="flex justify-center items-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
          </div>
        ) : categories.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            Không có danh mục nào. Vui lòng tạo danh mục trước.
          </div>
        ) : (
          <div className="grid grid-cols-3 gap-3">
            {categories.map((category) => (
              <button
                key={category.id}
                type="button"
                onClick={() => setValue("categoryId", category.id)}
                className={`flex flex-col items-center gap-2 p-3 rounded-lg border-2 transition-all ${
                  selectedCategory === category.id
                    ? "border-blue-500 bg-blue-50"
                    : "border-gray-200 hover:border-gray-300"
                }`}
              >
                <div className="text-3xl">{category.icon}</div>
                <div className="text-xs font-medium text-center">
                  {category.name}
                </div>
              </button>
            ))}
          </div>
        )}
        {errors.categoryId && (
          <p className="mt-1 text-sm text-red-500">
            {errors.categoryId.message}
          </p>
        )}
      </div>

      {/* Date Input */}
      <div>
        <label className="block text-sm font-medium mb-2">
          Ngày <span className="text-red-500">*</span>
        </label>
        <Controller
          name="date"
          control={control}
          render={({ field }) => (
            <DatePicker
              value={field.value}
              onChange={field.onChange}
              disabled={isLoading}
            />
          )}
        />
        {errors.date && (
          <p className="mt-1 text-sm text-red-500">{errors.date.message}</p>
        )}
      </div>

      {/* Note Input */}
      <div>
        <label className="block text-sm font-medium mb-2">Ghi chú</label>
        <textarea
          {...register("note")}
          rows={3}
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
          placeholder="Thêm ghi chú..."
          disabled={isLoading}
          maxLength={500}
        />
        {errors.note && (
          <p className="mt-1 text-sm text-red-500">{errors.note.message}</p>
        )}
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isLoading}
        className="w-full py-3 bg-blue-500 text-white font-medium rounded-lg hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
      >
        {isLoading ? "Đang lưu..." : "Lưu giao dịch"}
      </button>
    </form>
  );
}
