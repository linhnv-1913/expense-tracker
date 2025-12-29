"use client";

import { useState } from "react";
import { DateRangePicker } from "@/components/ui/date-range-picker";
import { startOfWeek, endOfWeek, startOfMonth, endOfMonth } from "date-fns";

export interface FilterState {
  startDate?: Date;
  endDate?: Date;
  preset?: "week" | "month" | "custom";
}

interface TransactionFiltersProps {
  filters: FilterState;
  onFiltersChange: (filters: FilterState) => void;
  onClearFilters: () => void;
}

export function TransactionFilters({
  filters,
  onFiltersChange,
  onClearFilters,
}: TransactionFiltersProps) {
  const [showDatePicker, setShowDatePicker] = useState(false);

  // T097: Date range calculation helpers
  const handlePresetFilter = (preset: "week" | "month") => {
    const now = new Date();
    let startDate: Date;
    let endDate: Date;

    if (preset === "week") {
      startDate = startOfWeek(now, { weekStartsOn: 1 }); // Monday
      endDate = endOfWeek(now, { weekStartsOn: 1 });
    } else {
      startDate = startOfMonth(now);
      endDate = endOfMonth(now);
    }

    onFiltersChange({ startDate, endDate, preset });
  };

  const handleCustomDateRange = (start: Date, end: Date) => {
    onFiltersChange({ startDate: start, endDate: end, preset: "custom" });
    setShowDatePicker(false);
  };

  const hasActiveFilters = filters.startDate || filters.endDate;

  return (
    <div className="space-y-4">
      {/* T096: Filter tabs */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        <button
          onClick={() => handlePresetFilter("week")}
          className={`px-4 py-2 rounded-lg whitespace-nowrap transition-colors ${
            filters.preset === "week"
              ? "bg-blue-500 text-white"
              : "bg-gray-100 text-gray-700 hover:bg-gray-200"
          }`}
        >
          Tuần này
        </button>
        <button
          onClick={() => handlePresetFilter("month")}
          className={`px-4 py-2 rounded-lg whitespace-nowrap transition-colors ${
            filters.preset === "month"
              ? "bg-blue-500 text-white"
              : "bg-gray-100 text-gray-700 hover:bg-gray-200"
          }`}
        >
          Tháng này
        </button>
        <button
          onClick={() => setShowDatePicker(true)}
          className={`px-4 py-2 rounded-lg whitespace-nowrap transition-colors ${
            filters.preset === "custom"
              ? "bg-blue-500 text-white"
              : "bg-gray-100 text-gray-700 hover:bg-gray-200"
          }`}
        >
          Tùy chỉnh
        </button>
      </div>

      {/* T098: Filter badge */}
      {hasActiveFilters && (
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-2 px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm">
            {filters.preset === "week" && "Tuần này"}
            {filters.preset === "month" && "Tháng này"}
            {filters.preset === "custom" && "Khoảng tùy chỉnh"}
            {/* T099: Clear filter button */}
            <button
              onClick={onClearFilters}
              className="hover:bg-blue-100 rounded-full p-0.5"
              aria-label="Xóa bộ lọc"
            >
              <svg
                className="w-4 h-4"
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
          </div>
        </div>
      )}

      {/* T093: Custom date range picker */}
      {showDatePicker && (
        <DateRangePicker
          onSelect={handleCustomDateRange}
          onClose={() => setShowDatePicker(false)}
        />
      )}
    </div>
  );
}
