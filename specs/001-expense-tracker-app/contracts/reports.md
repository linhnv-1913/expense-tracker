# API Contracts: Reports & Analytics

**Base URL**: `/api/reports`
**Auth Required**: Yes (all endpoints)
**Purpose**: Dashboard summary, charts data, và CSV export

## Endpoints Summary

| Method | Endpoint              | Purpose                                      |
| ------ | --------------------- | -------------------------------------------- |
| GET    | `/reports/summary`    | Dashboard summary (balance, income, expense) |
| GET    | `/reports/pie-chart`  | Pie chart data (expenses by category %)      |
| GET    | `/reports/bar-chart`  | Bar chart data (income vs expense over time) |
| GET    | `/reports/export-csv` | Export transactions to CSV                   |

---

## GET /reports/summary

**Purpose**: Dashboard summary data (Total Balance, Income, Expense)

**Query Parameters**:

```typescript
{
  period?: 'today' | 'week' | 'month' | 'all';  // Default: 'month'
}
```

**Request Example**:

```http
GET /api/reports/summary?period=month
Authorization: Bearer <access_token>
```

**Response 200 OK**:

```json
{
  "totalBalance": "5250000.00",
  "periodIncome": "8000000.00",
  "periodExpense": "2750000.00",
  "period": "month",
  "periodStart": "2025-12-01T00:00:00.000Z",
  "periodEnd": "2025-12-31T23:59:59.999Z"
}
```

**Response Schema**:

```typescript
{
  totalBalance: string; // All-time balance: total income - total expense
  periodIncome: string; // Income trong period đã chọn
  periodExpense: string; // Expense trong period đã chọn
  period: "today" | "week" | "month" | "all";
  periodStart: string; // ISO date
  periodEnd: string; // ISO date
}
```

**Calculation Logic**:

```typescript
// Total Balance (all time)
totalBalance = SUM(income amounts) - SUM(expense amounts)

// Period Income
periodIncome = SUM(income amounts WHERE date >= periodStart AND date <= periodEnd)

// Period Expense
periodExpense = SUM(expense amounts WHERE date >= periodStart AND date <= periodEnd)
```

**Caching**: Cache response for 5 minutes (lightweight query)

---

## GET /reports/pie-chart

**Purpose**: Pie chart data - expenses breakdown by category

**Query Parameters**:

```typescript
{
  period?: 'today' | 'week' | 'month' | 'custom';  // Default: 'month'
  startDate?: string;  // Required if period='custom', ISO date
  endDate?: string;    // Required if period='custom', ISO date
}
```

**Request Example**:

```http
GET /api/reports/pie-chart?period=month
Authorization: Bearer <access_token>
```

**Response 200 OK**:

```json
{
  "period": "month",
  "periodStart": "2025-12-01T00:00:00.000Z",
  "periodEnd": "2025-12-31T23:59:59.999Z",
  "totalExpense": "2750000.00",
  "data": [
    {
      "categoryId": "cm4cat001",
      "categoryName": "Ăn uống",
      "icon": "🍔",
      "color": "#FF6B6B",
      "amount": "1100000.00",
      "percentage": 40.0,
      "transactionCount": 15
    },
    {
      "categoryId": "cm4cat002",
      "categoryName": "Nhà cửa",
      "icon": "🏠",
      "color": "#4ECDC4",
      "amount": "825000.00",
      "percentage": 30.0,
      "transactionCount": 3
    },
    {
      "categoryId": "cm4cat003",
      "categoryName": "Di chuyển",
      "icon": "🚗",
      "color": "#45B7D1",
      "amount": "550000.00",
      "percentage": 20.0,
      "transactionCount": 8
    },
    {
      "categoryId": "cm4cat007",
      "categoryName": "Khác",
      "icon": "📦",
      "color": "#95A5A6",
      "amount": "275000.00",
      "percentage": 10.0,
      "transactionCount": 5
    }
  ]
}
```

**Response Schema**:

```typescript
{
  period: string;
  periodStart: string;
  periodEnd: string;
  totalExpense: string;
  data: Array<{
    categoryId: string;
    categoryName: string;
    icon: string;
    color: string;
    amount: string;
    percentage: number; // Rounded to 1 decimal place
    transactionCount: number;
  }>;
}
```

**Calculation Logic**:

```sql
-- Group by category, calculate sum and percentage
SELECT
  categoryId,
  SUM(amount) as amount,
  COUNT(*) as transactionCount,
  (SUM(amount) / totalExpense * 100) as percentage
FROM transactions
WHERE
  userId = ? AND
  type = 'EXPENSE' AND
  date >= periodStart AND
  date <= periodEnd
GROUP BY categoryId
ORDER BY amount DESC;
```

**Empty State**: Nếu không có expense transactions trong period, return `data: []`.

---

## GET /reports/bar-chart

**Purpose**: Bar chart data - income vs expense comparison over time

**Query Parameters**:

```typescript
{
  period?: 'week' | 'month' | 'year';  // Default: 'month'
  groupBy?: 'day' | 'week' | 'month';  // Default: auto based on period
}
```

**Request Example**:

```http
GET /api/reports/bar-chart?period=month&groupBy=week
Authorization: Bearer <access_token>
```

**Response 200 OK**:

```json
{
  "period": "month",
  "groupBy": "week",
  "periodStart": "2025-12-01T00:00:00.000Z",
  "periodEnd": "2025-12-31T23:59:59.999Z",
  "data": [
    {
      "label": "Tuần 1",
      "startDate": "2025-12-01T00:00:00.000Z",
      "endDate": "2025-12-07T23:59:59.999Z",
      "income": "2000000.00",
      "expense": "650000.00",
      "net": "1350000.00"
    },
    {
      "label": "Tuần 2",
      "startDate": "2025-12-08T00:00:00.000Z",
      "endDate": "2025-12-14T23:59:59.999Z",
      "income": "0.00",
      "expense": "720000.00",
      "net": "-720000.00"
    },
    {
      "label": "Tuần 3",
      "startDate": "2025-12-15T00:00:00.000Z",
      "endDate": "2025-12-21T23:59:59.999Z",
      "income": "6000000.00",
      "expense": "890000.00",
      "net": "5110000.00"
    },
    {
      "label": "Tuần 4",
      "startDate": "2025-12-22T00:00:00.000Z",
      "endDate": "2025-12-31T23:59:59.999Z",
      "income": "0.00",
      "expense": "490000.00",
      "net": "-490000.00"
    }
  ]
}
```

**Response Schema**:

```typescript
{
  period: string;
  groupBy: "day" | "week" | "month";
  periodStart: string;
  periodEnd: string;
  data: Array<{
    label: string; // "Tuần 1", "15/12", "Tháng 12"
    startDate: string;
    endDate: string;
    income: string;
    expense: string;
    net: string; // income - expense
  }>;
}
```

**Auto GroupBy Logic**:

- period='week' → groupBy='day' (7 bars)
- period='month' → groupBy='week' (4-5 bars)
- period='year' → groupBy='month' (12 bars)

---

## GET /reports/export-csv

**Purpose**: Export transactions to CSV file

**Query Parameters** (same as GET /transactions):

```typescript
{
  type?: 'INCOME' | 'EXPENSE';
  categoryId?: string;
  startDate?: string;
  endDate?: string;
  search?: string;
}
```

**Request Example**:

```http
GET /api/reports/export-csv?startDate=2025-12-01&endDate=2025-12-31
Authorization: Bearer <access_token>
```

**Response 200 OK**:

```
Content-Type: text/csv
Content-Disposition: attachment; filename="expense-tracker-2025-12-19.csv"

Date,Category,Type,Amount,Note
2025-12-15,Ăn uống,Chi tiêu,50000,"Ăn trưa với đồng nghiệp"
2025-12-14,Lương,Thu nhập,8000000,""
2025-12-13,Di chuyển,Chi tiêu,35000,"Grab đi làm"
```

**CSV Format**:

- Encoding: UTF-8 with BOM (để Excel đọc được tiếng Việt)
- Delimiter: Comma (,)
- Quote character: Double quote (")
- Line ending: CRLF (\r\n) for Windows compatibility
- Columns: Date, Category, Type, Amount, Note

**CSV Schema**:

```
Date: YYYY-MM-DD format
Category: Category name (not ID)
Type: "Thu nhập" or "Chi tiêu" (Vietnamese, not INCOME/EXPENSE)
Amount: Plain number without formatting (50000, not 50.000₫)
Note: Quoted if contains comma or newline
```

**Filename Format**: `expense-tracker-{YYYY-MM-DD}.csv`

**Empty State**: Nếu không có transactions match filters, return empty CSV với headers only.

---

## Business Logic Notes

1. **Balance Calculation**: Total balance là all-time (không phụ thuộc period). Period income/expense chỉ tính trong khoảng thời gian đã chọn.

2. **Percentage Rounding**: Pie chart percentages làm tròn 1 decimal place. Tổng có thể không đúng 100% do làm tròn (acceptable).

3. **Category Colors**: Sử dụng color từ category model cho consistent visualization.

4. **Date Ranges**:

   - today: 00:00:00 → 23:59:59 hôm nay
   - week: Thứ 2 tuần này → Chủ nhật tuần này
   - month: Ngày 1 → Cuối tháng hiện tại
   - custom: User-defined start/end dates

5. **CSV Special Characters**: Note field có thể chứa comma, newline → PHẢI quote properly.

6. **CSV UTF-8 BOM**: Thêm BOM (\uFEFF) đầu file để Excel mở được tiếng Việt without encoding issues.

## Frontend Usage Example

```typescript
// Dashboard summary
const summary = await getDashboardSummary("month");
console.log(`Balance: ${summary.totalBalance}₫`);
console.log(`Income tháng này: ${summary.periodIncome}₫`);

// Pie chart
const pieData = await getPieChartData("month");
<PieChart data={pieData.data} />;

// Bar chart
const barData = await getBarChartData("month", "week");
<BarChart data={barData.data} />;

// Export CSV
const blob = await exportCSV({
  startDate: "2025-12-01",
  endDate: "2025-12-31",
});
downloadFile(blob, "expense-tracker-2025-12-19.csv");
```

## Chart Library Integration (Recharts)

```typescript
// Pie Chart
<ResponsiveContainer width="100%" height={300}>
  <PieChart>
    <Pie
      data={pieData.data}
      dataKey="amount"
      nameKey="categoryName"
      cx="50%"
      cy="50%"
      label={(entry) => `${entry.categoryName} (${entry.percentage}%)`}
    >
      {pieData.data.map((entry, index) => (
        <Cell key={entry.categoryId} fill={entry.color} />
      ))}
    </Pie>
    <Tooltip formatter={(value) => `${Number(value).toLocaleString('vi-VN')}₫`} />
  </PieChart>
</ResponsiveContainer>

// Bar Chart
<ResponsiveContainer width="100%" height={300}>
  <BarChart data={barData.data}>
    <XAxis dataKey="label" />
    <YAxis />
    <Tooltip formatter={(value) => `${Number(value).toLocaleString('vi-VN')}₫`} />
    <Bar dataKey="income" fill="#52C41A" name="Thu nhập" />
    <Bar dataKey="expense" fill="#FF4D4F" name="Chi tiêu" />
  </BarChart>
</ResponsiveContainer>
```
