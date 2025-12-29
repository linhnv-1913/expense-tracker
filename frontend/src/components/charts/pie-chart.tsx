"use client";

import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Legend,
  Tooltip,
} from "recharts";

interface PieChartData {
  categoryName: string;
  categoryIcon: string;
  categoryColor: string;
  amount: string;
  percentage: string;
}

interface PieChartComponentProps {
  data: PieChartData[];
  total: string;
}

export function PieChartComponent({ data, total }: PieChartComponentProps) {
  if (data.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500">
        <div className="text-4xl mb-4">📊</div>
        <p>Chưa có dữ liệu</p>
      </div>
    );
  }

  const chartData = data.map((item) => ({
    name: item.categoryName,
    value: Number(item.amount),
    percentage: item.percentage,
    icon: item.categoryIcon,
    color: item.categoryColor,
  }));

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-white p-3 rounded-lg shadow-lg border">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-2xl">{data.icon}</span>
            <p className="font-medium">{data.name}</p>
          </div>
          <p className="text-sm text-gray-600">
            {Number(data.value).toLocaleString("vi-VN")} ₫
          </p>
          <p className="text-sm font-bold text-blue-600">{data.percentage}%</p>
        </div>
      );
    }
    return null;
  };

  const CustomLabel = ({
    cx,
    cy,
    midAngle,
    innerRadius,
    outerRadius,
    percent,
  }: any) => {
    if (percent < 0.05) return null; // Don't show label if < 5%

    const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
    const x = cx + radius * Math.cos(-midAngle * (Math.PI / 180));
    const y = cy + radius * Math.sin(-midAngle * (Math.PI / 180));

    return (
      <text
        x={x}
        y={y}
        fill="white"
        textAnchor={x > cx ? "start" : "end"}
        dominantBaseline="central"
        className="text-sm font-bold"
      >
        {`${(percent * 100).toFixed(0)}%`}
      </text>
    );
  };

  return (
    <div>
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={chartData}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={CustomLabel}
            outerRadius={100}
            fill="#8884d8"
            dataKey="value"
          >
            {chartData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
        </PieChart>
      </ResponsiveContainer>

      {/* T125: Top Categories List */}
      <div className="mt-6">
        <h3 className="font-semibold text-gray-900 mb-3">
          Chi tiết theo danh mục
        </h3>
        <div className="space-y-2">
          {data.map((item, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl">{item.categoryIcon}</span>
                <div>
                  <div className="font-medium text-gray-900">
                    {item.categoryName}
                  </div>
                  <div className="text-sm text-gray-500">
                    {item.percentage}%
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className="font-semibold text-gray-900">
                  {Number(item.amount).toLocaleString("vi-VN")} ₫
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-4 pt-4 border-t">
        <div className="flex justify-between items-center">
          <span className="font-semibold text-gray-900">Tổng chi tiêu:</span>
          <span className="text-xl font-bold text-red-600">
            {Number(total).toLocaleString("vi-VN")} ₫
          </span>
        </div>
      </div>
    </div>
  );
}
