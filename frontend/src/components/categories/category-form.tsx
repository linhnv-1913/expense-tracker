"use client";

import { useState } from "react";
import { EmojiPicker } from "@/components/ui/emoji-picker";
import { ColorPicker } from "@/components/ui/color-picker";

interface CategoryFormData {
  name: string;
  icon: string;
  color: string;
  type: "INCOME" | "EXPENSE";
}

interface CategoryFormProps {
  defaultValues?: Partial<CategoryFormData>;
  onSubmit: (data: CategoryFormData) => void;
  onCancel: () => void;
  isLoading?: boolean;
}

export function CategoryForm({
  defaultValues,
  onSubmit,
  onCancel,
  isLoading,
}: CategoryFormProps) {
  const [formData, setFormData] = useState<CategoryFormData>({
    name: defaultValues?.name || "",
    icon: defaultValues?.icon || "📦",
    color: defaultValues?.color || "#3b82f6",
    type: defaultValues?.type || "EXPENSE",
  });

  const [errors, setErrors] = useState<
    Partial<Record<keyof CategoryFormData, string>>
  >({});

  const validate = () => {
    const newErrors: Partial<Record<keyof CategoryFormData, string>> = {};

    if (!formData.name.trim()) {
      newErrors.name = "Tên danh mục không được để trống";
    } else if (formData.name.length > 50) {
      newErrors.name = "Tên danh mục không được vượt quá 50 ký tự";
    }

    if (!formData.icon) {
      newErrors.icon = "Vui lòng chọn icon";
    }

    if (!formData.color) {
      newErrors.color = "Vui lòng chọn màu";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onSubmit(formData);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Type Toggle */}
      <div>
        <label className="block text-sm font-medium mb-2">
          Loại giao dịch <span className="text-red-500">*</span>
        </label>
        <div className="grid grid-cols-2 gap-4">
          <button
            type="button"
            onClick={() => setFormData({ ...formData, type: "EXPENSE" })}
            className={`p-4 rounded-lg border-2 transition-colors ${
              formData.type === "EXPENSE"
                ? "border-red-500 bg-red-50"
                : "border-gray-200"
            }`}
            disabled={!!defaultValues?.type}
          >
            <div className="text-2xl mb-2">💸</div>
            <div className="font-medium">Chi tiêu</div>
          </button>
          <button
            type="button"
            onClick={() => setFormData({ ...formData, type: "INCOME" })}
            className={`p-4 rounded-lg border-2 transition-colors ${
              formData.type === "INCOME"
                ? "border-green-500 bg-green-50"
                : "border-gray-200"
            }`}
            disabled={!!defaultValues?.type}
          >
            <div className="text-2xl mb-2">💰</div>
            <div className="font-medium">Thu nhập</div>
          </button>
        </div>
      </div>

      {/* Name Input */}
      <div>
        <label className="block text-sm font-medium mb-2">
          Tên danh mục <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="Ví dụ: Thú cưng"
          disabled={isLoading}
          maxLength={50}
        />
        {errors.name && (
          <p className="mt-1 text-sm text-red-500">{errors.name}</p>
        )}
      </div>

      {/* Icon Picker */}
      <div>
        <label className="block text-sm font-medium mb-2">
          Icon <span className="text-red-500">*</span>
        </label>
        <EmojiPicker
          value={formData.icon}
          onChange={(icon) => setFormData({ ...formData, icon })}
        />
        {errors.icon && (
          <p className="mt-1 text-sm text-red-500">{errors.icon}</p>
        )}
      </div>

      {/* Color Picker */}
      <div>
        <label className="block text-sm font-medium mb-2">
          Màu sắc <span className="text-red-500">*</span>
        </label>
        <ColorPicker
          value={formData.color}
          onChange={(color) => setFormData({ ...formData, color })}
        />
        {errors.color && (
          <p className="mt-1 text-sm text-red-500">{errors.color}</p>
        )}
      </div>

      {/* Buttons */}
      <div className="flex gap-3">
        <button
          type="button"
          onClick={onCancel}
          className="flex-1 py-3 border border-gray-300 rounded-lg hover:bg-gray-50"
          disabled={isLoading}
        >
          Hủy
        </button>
        <button
          type="submit"
          disabled={isLoading}
          className="flex-1 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? "Đang lưu..." : "Lưu"}
        </button>
      </div>
    </form>
  );
}
