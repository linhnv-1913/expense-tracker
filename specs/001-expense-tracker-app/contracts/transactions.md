# API Contracts: Transactions

**Base URL**: `/api/transactions`
**Auth Required**: Yes (all endpoints)
**Purpose**: CRUD operations cho transactions

## Endpoints Summary

| Method | Endpoint            | Purpose                       |
| ------ | ------------------- | ----------------------------- |
| GET    | `/transactions`     | List transactions với filters |
| POST   | `/transactions`     | Tạo transaction mới           |
| GET    | `/transactions/:id` | Lấy chi tiết transaction      |
| PATCH  | `/transactions/:id` | Cập nhật transaction          |
| DELETE | `/transactions/:id` | Xóa transaction               |

---

## GET /transactions

**Purpose**: Lấy danh sách transactions với filtering, sorting, pagination

**Query Parameters**:

```typescript
{
  type?: 'INCOME' | 'EXPENSE';        // Filter by type
  categoryId?: string;                 // Filter by category
  startDate?: string;                  // ISO date string (YYYY-MM-DD)
  endDate?: string;                    // ISO date string
  search?: string;                     // Search in note field
  sortBy?: 'date' | 'amount';         // Sort field
  sortOrder?: 'asc' | 'desc';         // Sort direction
  page?: number;                       // Page number (default: 1)
  limit?: number;                      // Items per page (default: 20, max: 100)
}
```

**Request Example**:

```http
GET /api/transactions?type=EXPENSE&startDate=2025-12-01&endDate=2025-12-31&sortBy=date&sortOrder=desc&page=1&limit=20
Authorization: Bearer <access_token>
```

**Response 200 OK**:

```json
{
  "data": [
    {
      "id": "cm4xyz789",
      "type": "EXPENSE",
      "amount": "50000.00",
      "date": "2025-12-15T10:30:00.000Z",
      "note": "Ăn trưa với đồng nghiệp",
      "category": {
        "id": "cm4cat001",
        "name": "Ăn uống",
        "icon": "🍔",
        "color": "#FF6B6B"
      },
      "createdAt": "2025-12-15T10:31:00.000Z",
      "updatedAt": "2025-12-15T10:31:00.000Z"
    }
  ],
  "meta": {
    "total": 45,
    "page": 1,
    "limit": 20,
    "totalPages": 3
  }
}
```

---

## POST /transactions

**Purpose**: Tạo transaction mới

**Request Body**:

```json
{
  "type": "EXPENSE",
  "amount": 50000,
  "date": "2025-12-15T10:30:00.000Z",
  "note": "Ăn trưa với đồng nghiệp",
  "categoryId": "cm4cat001"
}
```

**Validation Rules**:

- `type`: Required, must be 'INCOME' or 'EXPENSE'
- `amount`: Required, must be > 0
- `date`: Required, must not be future date
- `note`: Optional, max 500 characters
- `categoryId`: Required, must exist and match type

**Response 201 Created**:

```json
{
  "id": "cm4xyz789",
  "type": "EXPENSE",
  "amount": "50000.00",
  "date": "2025-12-15T10:30:00.000Z",
  "note": "Ăn trưa với đồng nghiệp",
  "category": {
    "id": "cm4cat001",
    "name": "Ăn uống",
    "icon": "🍔",
    "color": "#FF6B6B"
  },
  "createdAt": "2025-12-15T10:31:00.000Z",
  "updatedAt": "2025-12-15T10:31:00.000Z"
}
```

**Errors**:

- `400 Bad Request`: Validation failed
- `404 Not Found`: Category không tồn tại
- `401 Unauthorized`: No auth token

---

## GET /transactions/:id

**Purpose**: Lấy chi tiết một transaction

**Response 200 OK**: Same as POST response

**Errors**:

- `404 Not Found`: Transaction không tồn tại hoặc không thuộc về user

---

## PATCH /transactions/:id

**Purpose**: Cập nhật transaction (partial update)

**Request Body** (all fields optional):

```json
{
  "type": "INCOME",
  "amount": 100000,
  "date": "2025-12-16T10:30:00.000Z",
  "note": "Bonus tháng 12",
  "categoryId": "cm4cat010"
}
```

**Response 200 OK**: Updated transaction object

**Errors**:

- `400 Bad Request`: Validation failed
- `404 Not Found`: Transaction không tồn tại

---

## DELETE /transactions/:id

**Purpose**: Xóa transaction

**Response 200 OK**:

```json
{
  "message": "Đã xóa giao dịch thành công"
}
```

**Errors**:

- `404 Not Found`: Transaction không tồn tại

---

## Business Logic Notes

1. **Type và Category Match**: Transaction type PHẢI match với Category type. Nếu transaction là EXPENSE, category phải là EXPENSE category.

2. **Balance Calculation**: Mỗi khi create/update/delete transaction, balance sẽ tự động recalculate. Không cần endpoint riêng cho balance.

3. **Soft Delete** (Future): Hiện tại hard delete. Future có thể implement soft delete với `deletedAt` field.

4. **Optimistic Updates**: Frontend có thể show update ngay lập tức (optimistic UI), backend sẽ sync sau.

5. **Date Validation**: Date không được ở tương lai. Validate ở backend.

6. **Amount Precision**: Decimal(15,2) - 2 decimal places. Backend PHẢI return string để tránh floating point errors.

## Frontend Usage Example

```typescript
// Create transaction
const newTransaction = await createTransaction({
  type: "EXPENSE",
  amount: 50000,
  date: new Date(),
  note: "Ăn trưa",
  categoryId: "cm4cat001",
});

// List transactions with filters
const { data, meta } = await getTransactions({
  type: "EXPENSE",
  startDate: startOfMonth(new Date()),
  endDate: endOfMonth(new Date()),
  sortBy: "date",
  sortOrder: "desc",
  page: 1,
  limit: 20,
});

// Update transaction
await updateTransaction("cm4xyz789", {
  amount: 60000,
  note: "Ăn trưa + cafe",
});

// Delete transaction
await deleteTransaction("cm4xyz789");
```
