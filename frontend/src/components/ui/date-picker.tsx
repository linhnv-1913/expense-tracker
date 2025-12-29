"use client";

import { format } from "date-fns";
import { vi } from "date-fns/locale";

interface DatePickerProps {
  value: Date;
  onChange: (date: Date) => void;
  disabled?: boolean;
}

export function DatePicker({ value, onChange, disabled }: DatePickerProps) {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const date = new Date(e.target.value);
    onChange(date);
  };

  return (
    <div className="relative">
      <input
        type="date"
        value={format(value, "yyyy-MM-dd")}
        onChange={handleChange}
        disabled={disabled}
        max={format(new Date(), "yyyy-MM-dd")}
        className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:opacity-50 disabled:cursor-not-allowed"
      />
    </div>
  );
}
