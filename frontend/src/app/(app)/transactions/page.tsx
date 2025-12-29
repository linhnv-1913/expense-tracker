"use client";

import { useState } from "react";
import { TransactionList } from "@/components/transactions/transaction-list";
import {
  TransactionFilters,
  FilterState,
} from "@/components/transactions/transaction-filters";
import { useTransactions } from "@/hooks/use-transactions";
import { useDebounce } from "@/hooks/use-debounce";
import { useExportCsv } from "@/hooks/use-export-csv";
import { Button } from "@/components/ui/button";

export default function TransactionsPage() {
  // T096: Filter state management
  const [filters, setFilters] = useState<FilterState>({});
  const [page, setPage] = useState(1);
  // T104: Search state
  const [searchQuery, setSearchQuery] = useState("");

  // T105: Debounce search query
  const debouncedSearch = useDebounce(searchQuery, 500);

  // T152: Export CSV hook
  const { exportCsv, isExporting } = useExportCsv();

  // T095, T106: Fetch transactions với filters và search
  const { data, isLoading } = useTransactions({
    startDate: filters.startDate,
    endDate: filters.endDate,
    search: debouncedSearch,
    page,
    limit: 20,
  });

  const handleFiltersChange = (newFilters: FilterState) => {
    setFilters(newFilters);
    setPage(1); // Reset to first page when filters change
  };

  // T099: Clear filters
  const handleClearFilters = () => {
    setFilters({});
    setPage(1);
  };

  // T100: Load more for pagination
  const handleLoadMore = () => {
    if (data?.meta && page < data.meta.totalPages) {
      setPage((prev) => prev + 1);
    }
  };

  const hasMore = data?.meta ? page < data.meta.totalPages : false;

  // T151: Handle CSV export with current filters
  const handleExport = () => {
    exportCsv({
      startDate: filters.startDate?.toISOString(),
      endDate: filters.endDate?.toISOString(),
      search: debouncedSearch,
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b sticky top-0 z-10">
        <div className="max-w-2xl mx-auto p-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold">Giao dịch</h1>
            {/* T151: Export CSV Button */}
            <Button
              onClick={handleExport}
              disabled={isExporting}
              variant="outline"
              size="sm"
              className="gap-2"
            >
              {isExporting ? (
                <>
                  {/* T153: Loading spinner */}
                  <svg
                    className="animate-spin h-4 w-4"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    />
                  </svg>
                  Đang xuất...
                </>
              ) : (
                <>
                  <svg
                    className="h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                    />
                  </svg>
                  Xuất CSV
                </>
              )}
            </Button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-2xl mx-auto p-4 space-y-4">
        {/* T104: SearchBar */}
        <div className="relative">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setPage(1);
            }}
            placeholder="Tìm kiếm giao dịch..."
            className="w-full pl-10 pr-10 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <svg
            className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
          {/* T108: Clear search button */}
          {searchQuery && (
            <button
              onClick={() => {
                setSearchQuery("");
                setPage(1);
              }}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              aria-label="Xóa tìm kiếm"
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
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          )}
        </div>

        {/* T092: Transaction Filters */}
        <TransactionFilters
          filters={filters}
          onFiltersChange={handleFiltersChange}
          onClearFilters={handleClearFilters}
        />

        {/* Summary */}
        {data?.meta && (
          <div className="text-sm text-gray-600">
            Hiển thị {data.data.length} / {data.meta.total} giao dịch
          </div>
        )}

        {/* T091: Transaction List */}
        <div className="bg-white rounded-lg shadow-sm p-4">
          <TransactionList
            transactions={data?.data || []}
            isLoading={isLoading}
            onLoadMore={handleLoadMore}
            hasMore={hasMore}
            emptyMessage={
              searchQuery
                ? "Không tìm thấy giao dịch nào" // T107: Empty state for search
                : "Chưa có giao dịch nào"
            }
          />
        </div>
      </div>
    </div>
  );
}
