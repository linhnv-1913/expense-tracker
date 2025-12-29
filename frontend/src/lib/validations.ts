import { z } from "zod";

// Transaction validation schema
export const transactionSchema = z.object({
  type: z.enum(["INCOME", "EXPENSE"], {
    message: "Loại giao dịch là bắt buộc",
  }),
  amount: z
    .number({
      message: "Số tiền phải là số",
    })
    .positive("Số tiền phải lớn hơn 0"),
  categoryId: z.string({
    message: "Danh mục là bắt buộc",
  }),
  date: z.date({
    message: "Ngày là bắt buộc",
  }),
  note: z.string().max(500, "Ghi chú tối đa 500 ký tự").optional(),
});

export type TransactionFormData = z.infer<typeof transactionSchema>;

// Category validation schema
export const categorySchema = z.object({
  name: z
    .string({
      message: "Tên danh mục là bắt buộc",
    })
    .min(1, "Tên danh mục là bắt buộc")
    .max(100, "Tên danh mục tối đa 100 ký tự"),
  icon: z.string({
    message: "Biểu tượng là bắt buộc",
  }),
  color: z
    .string({
      message: "Màu sắc là bắt buộc",
    })
    .regex(/^#[0-9A-Fa-f]{6}$/, "Màu sắc không hợp lệ"),
  type: z.enum(["INCOME", "EXPENSE"], {
    message: "Loại danh mục là bắt buộc",
  }),
});

export type CategoryFormData = z.infer<typeof categorySchema>;
