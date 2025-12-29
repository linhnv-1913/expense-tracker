"use client";

import { useState } from "react";
import { CategoryForm } from "@/components/categories/category-form";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import {
  useCategories,
  useCreateCategory,
  useUpdateCategory,
  useDeleteCategory,
} from "@/hooks/use-categories";
import type { Category } from "@/types/category";
import { toast } from "sonner";

export default function CategoriesPage() {
  const [showForm, setShowForm] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [deletingCategory, setDeletingCategory] = useState<Category | null>(
    null
  );

  const { data: categories = [], isLoading } = useCategories();
  const createMutation = useCreateCategory();
  const updateMutation = useUpdateCategory();
  const deleteMutation = useDeleteCategory();

  const customCategories = categories.filter((cat) => !cat.isDefault);
  const defaultCategories = categories.filter((cat) => cat.isDefault);

  const handleCreate = async (data: any) => {
    try {
      await createMutation.mutateAsync(data);
      toast.success("Đã tạo danh mục mới");
      setShowForm(false);
    } catch (error: any) {
      // T144: Handle error 409
      if (error.response?.status === 409) {
        toast.error("Category còn giao dịch, không thể xóa");
      } else {
        toast.error(error.response?.data?.message || "Không thể tạo danh mục");
      }
    }
  };

  const handleUpdate = async (data: any) => {
    if (!editingCategory) return;

    try {
      await updateMutation.mutateAsync({
        id: editingCategory.id,
        data,
      });
      toast.success("Đã cập nhật danh mục");
      setEditingCategory(null);
    } catch (error: any) {
      toast.error(
        error.response?.data?.message || "Không thể cập nhật danh mục"
      );
    }
  };

  const handleDelete = async () => {
    if (!deletingCategory) return;

    try {
      await deleteMutation.mutateAsync(deletingCategory.id);
      toast.success("Đã xóa danh mục");
      setDeletingCategory(null);
    } catch (error: any) {
      // T144: Handle error 409
      if (error.response?.status === 409) {
        toast.error("Danh mục còn giao dịch, không thể xóa");
      } else {
        toast.error(error.response?.data?.message || "Không thể xóa danh mục");
      }
      setDeletingCategory(null);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <>
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <div className="bg-white border-b sticky top-0 z-10">
          <div className="max-w-2xl mx-auto p-4">
            <div className="flex items-center justify-between">
              <h1 className="text-2xl font-bold">Quản lý danh mục</h1>
              <button
                onClick={() => setShowForm(true)}
                className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
              >
                + Tạo mới
              </button>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="max-w-2xl mx-auto p-4 space-y-6">
          {/* Custom Categories */}
          {customCategories.length > 0 && (
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-lg font-semibold mb-4">Danh mục tùy chỉnh</h2>
              <div className="space-y-2">
                {customCategories.map((category) => (
                  <div
                    key={category.id}
                    className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className="w-12 h-12 rounded-full flex items-center justify-center text-2xl"
                        style={{ backgroundColor: `${category.color}20` }}
                      >
                        {category.icon}
                      </div>
                      <div>
                        <div className="font-medium text-gray-900">
                          {category.name}
                        </div>
                        <div className="text-sm text-gray-500">
                          {category.type === "INCOME" ? "Thu nhập" : "Chi tiêu"}
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => setEditingCategory(category)}
                        className="px-3 py-1 text-blue-600 hover:bg-blue-50 rounded"
                      >
                        Sửa
                      </button>
                      <button
                        onClick={() => setDeletingCategory(category)}
                        className="px-3 py-1 text-red-600 hover:bg-red-50 rounded"
                      >
                        Xóa
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Default Categories */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-lg font-semibold mb-4">Danh mục mặc định</h2>
            <div className="grid grid-cols-2 gap-3">
              {defaultCategories.map((category) => (
                <div
                  key={category.id}
                  className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg"
                >
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-xl"
                    style={{ backgroundColor: `${category.color}20` }}
                  >
                    {category.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-medium text-sm text-gray-900 truncate">
                      {category.name}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* T142: Form Modal */}
      {(showForm || editingCategory) && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg p-6 max-w-md w-full max-h-[90vh] overflow-y-auto">
            <h2 className="text-xl font-bold mb-4">
              {editingCategory ? "Sửa danh mục" : "Tạo danh mục mới"}
            </h2>
            <CategoryForm
              defaultValues={editingCategory || undefined}
              onSubmit={editingCategory ? handleUpdate : handleCreate}
              onCancel={() => {
                setShowForm(false);
                setEditingCategory(null);
              }}
              isLoading={createMutation.isPending || updateMutation.isPending}
            />
          </div>
        </div>
      )}

      {/* T143: Delete Confirmation Dialog */}
      <ConfirmDialog
        open={!!deletingCategory}
        onOpenChange={(open) => !open && setDeletingCategory(null)}
        title="Xác nhận xóa"
        description={`Bạn có chắc chắn muốn xóa danh mục "${deletingCategory?.name}"? Hành động này không thể hoàn tác.`}
        confirmText="Xóa"
        cancelText="Hủy"
        onConfirm={handleDelete}
        variant="destructive"
      />
    </>
  );
}
