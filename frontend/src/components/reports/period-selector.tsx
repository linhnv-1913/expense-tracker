"use client";

interface PeriodSelectorProps {
  value: "today" | "week" | "month" | "all";
  onChange: (period: "today" | "week" | "month" | "all") => void;
}

export function PeriodSelector({ value, onChange }: PeriodSelectorProps) {
  const periods = [
    { value: "today" as const, label: "Hôm nay" },
    { value: "week" as const, label: "Tuần này" },
    { value: "month" as const, label: "Tháng này" },
    { value: "all" as const, label: "Tất cả" },
  ];

  return (
    <div className="flex gap-2 overflow-x-auto pb-2">
      {periods.map((period) => (
        <button
          key={period.value}
          onClick={() => onChange(period.value)}
          className={`px-4 py-2 rounded-lg whitespace-nowrap transition-colors ${
            value === period.value
              ? "bg-blue-500 text-white"
              : "bg-gray-100 text-gray-700 hover:bg-gray-200"
          }`}
        >
          {period.label}
        </button>
      ))}
    </div>
  );
}
