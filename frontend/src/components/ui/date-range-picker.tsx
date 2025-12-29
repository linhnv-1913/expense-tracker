"use client";

import { useState } from "react";
import { format } from "date-fns";
import { vi } from "date-fns/locale";
import { Calendar } from "@/components/ui/calendar";

interface DateRangePickerProps {
  onSelect: (start: Date, end: Date) => void;
  onClose: () => void;
}

export function DateRangePicker({ onSelect, onClose }: DateRangePickerProps) {
  const [startDate, setStartDate] = useState<Date | undefined>(undefined);
  const [endDate, setEndDate] = useState<Date | undefined>(undefined);

  const handleDateSelect = (date: Date | undefined) => {
    if (!date) return;

    if (!startDate) {
      setStartDate(date);
    } else if (!endDate) {
      if (date >= startDate) {
        setEndDate(date);
      } else {
        // If selected date is before start, reset and start over
        setStartDate(date);
        setEndDate(undefined);
      }
    } else {
      // Reset selection
      setStartDate(date);
      setEndDate(undefined);
    }
  };

  const handleConfirm = () => {
    if (startDate && endDate) {
      onSelect(startDate, endDate);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg p-6 max-w-md w-full">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold">Chọn khoảng thời gian</h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            <svg
              className="w-6 h-6"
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

        <div className="mb-4 text-sm text-gray-600">
          {startDate && (
            <div>Từ: {format(startDate, "dd MMM yyyy", { locale: vi })}</div>
          )}
          {endDate && (
            <div>Đến: {format(endDate, "dd MMM yyyy", { locale: vi })}</div>
          )}
          {!startDate && <div>Chọn ngày bắt đầu</div>}
          {startDate && !endDate && <div>Chọn ngày kết thúc</div>}
        </div>

        <Calendar
          mode="single"
          selected={endDate || startDate}
          onSelect={handleDateSelect}
          locale={vi}
          className="rounded-md border"
        />

        <div className="mt-4 flex gap-2">
          <button
            onClick={onClose}
            className="flex-1 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
          >
            Hủy
          </button>
          <button
            onClick={handleConfirm}
            disabled={!startDate || !endDate}
            className="flex-1 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Xác nhận
          </button>
        </div>
      </div>
    </div>
  );
}
