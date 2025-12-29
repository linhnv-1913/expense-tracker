// T152: Hook for CSV export functionality
import { useState } from "react";
import { toast } from "sonner";
import { useAuthStore } from "@/store/auth-store";

interface ExportFilters {
  startDate?: string;
  endDate?: string;
  type?: "INCOME" | "EXPENSE";
  categoryId?: string;
  search?: string;
}

export function useExportCsv() {
  const [isExporting, setIsExporting] = useState(false);
  const token = useAuthStore((state) => state.token);

  const exportCsv = async (filters: ExportFilters = {}) => {
    try {
      setIsExporting(true);

      if (!token) {
        throw new Error("Chưa đăng nhập. Vui lòng đăng nhập lại.");
      }

      // Build query string
      const params = new URLSearchParams();
      if (filters.startDate) params.append("startDate", filters.startDate);
      if (filters.endDate) params.append("endDate", filters.endDate);
      if (filters.type) params.append("type", filters.type);
      if (filters.categoryId) params.append("categoryId", filters.categoryId);
      if (filters.search) params.append("search", filters.search);

      const queryString = params.toString();
      const url = `${process.env.NEXT_PUBLIC_API_URL}/reports/export-csv${
        queryString ? `?${queryString}` : ""
      }`;

      // Fetch CSV with credentials
      const response = await fetch(url, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error("[useExportCsv] Response error:", {
          status: response.status,
          statusText: response.statusText,
          body: errorText,
        });
        throw new Error(
          `Export failed: ${response.status} ${response.statusText}`
        );
      }

      // Get filename from Content-Disposition header or use default
      const contentDisposition = response.headers.get("Content-Disposition");
      let filename = "giao-dich.csv";
      if (contentDisposition) {
        const filenameMatch = contentDisposition.match(/filename="(.+)"/);
        if (filenameMatch) {
          filename = filenameMatch[1];
        }
      }

      // Get CSV content
      const blob = await response.blob();

      // T154: Handle empty state
      if (blob.size < 100) {
        // CSV with only headers is very small
        const text = await blob.text();
        const lines = text.split("\n").filter((line) => line.trim());
        if (lines.length <= 1) {
          toast.info("Không có giao dịch nào để xuất");
          return;
        }
      }

      // Create download link and trigger download
      const downloadUrl = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = downloadUrl;
      link.download = filename;
      document.body.appendChild(link);
      link.click();

      // Cleanup
      link.remove();
      window.URL.revokeObjectURL(downloadUrl);

      // T155: Success toast with count
      const text = await blob.text();
      const lines = text.split("\n").filter((line) => line.trim());
      const count = lines.length - 1; // Subtract header row
      toast.success(`Đã xuất ${count} giao dịch thành công`);
    } catch (error) {
      console.error("Export CSV error:", error);
      const errorMessage =
        error instanceof Error
          ? error.message
          : "Không thể xuất dữ liệu. Vui lòng thử lại!";
      toast.error(errorMessage);
    } finally {
      setIsExporting(false);
    }
  };

  return {
    exportCsv,
    isExporting,
  };
}
