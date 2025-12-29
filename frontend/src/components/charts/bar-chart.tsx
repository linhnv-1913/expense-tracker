"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

interface BarChartData {
  month: string;
  income: string;
  expense: string;
  net: string;
}

interface BarChartComponentProps {
  data: BarChartData[];
}

export function BarChartComponent({ data }: BarChartComponentProps) {
  if (data.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500">
        <div className="text-4xl mb-4">📊</div>
        <p>Chưa có dữ liệu</p>
      </div>
    );
  }

  const chartData = data.map((item) => ({
    month: item.month,
    "Thu nhập": Number(item.income),
    "Chi tiêu": Number(item.expense),
  }));

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 rounded-lg shadow-lg border">
          <p className="font-medium mb-2">{label}</p>
          {payload.map((entry: any, index: number) => (
            <p key={index} style={{ color: entry.color }} className="text-sm">
              {entry.name}: {entry.value.toLocaleString("vi-VN")} ₫
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip content={<CustomTooltip />} />
          <Legend />
          <Bar dataKey="Thu nhập" fill="#22c55e" />
          <Bar dataKey="Chi tiêu" fill="#ef4444" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
