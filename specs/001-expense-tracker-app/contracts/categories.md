# API Contracts: Categories

**Base URL**: `/api/categories`
**Auth Required**: Yes (all endpoints)
**Purpose**: List default categories và CRUD cho custom categories

## Endpoints Summary

| Method | Endpoint          | Purpose                                |
| ------ | ----------------- | -------------------------------------- |
| GET    | `/categories`     | List all categories (default + custom) |
| POST   | `/categories`     | Tạo custom category                    |
| PATCH  | `/categories/:id` | Cập nhật custom category               |
| DELETE | `/categories/:id` | Xóa custom category                    |

---

## GET /categories

**Purpose**: Lấy danh sách tất cả categories (default + user's custom)

**Query Parameters**:

```typescript
{
  type?: 'INCOME' | 'EXPENSE';  // Filter by type
}
```

**Request Example**:

```http
GET /api/categories?type=EXPENSE
Authorization: Bearer <access_token>
```

**Response 200 OK**:

```json
{
  "data": [
    {
      "id": "cm4cat001",
      "name": "Ăn uống",
      "icon": "🍔",
      "color": "#FF6B6B",
      "type": "EXPENSE",
      "isDefault": true
    },
    {
      "id": "cm4cat002",
      "name": "Nhà cửa",
      "icon": "🏠",
      "color": "#4ECDC4",
      "type": "EXPENSE",
      "isDefault": true
    },
    {
      "id": "cm4catcustom001",
      "name": "Thú cưng",
      "icon": "🐶",
      "color": "#95E1D3",
      "type": "EXPENSE",
      "isDefault": false
    }
  ]
}
```

**Default Categories**:

**EXPENSE**:

- Ăn uống (🍔, #FF6B6B)
- Nhà cửa (🏠, #4ECDC4)
- Di chuyển (🚗, #45B7D1)
- Giải trí (🎮, #FFA07A)
- Sức khỏe (💊, #98D8C8)
- Mua sắm (🛍️, #F7DC6F)
- Khác (📦, #95A5A6)

**INCOME**:

- Lương (💰, #52C41A)
- Thưởng (🎁, #FFD93D)
- Đầu tư (📈, #6BCB77)
- Khác (💵, #95A5A6)

---

## POST /categories

**Purpose**: Tạo custom category

**Request Body**:

```json
{
  "name": "Thú cưng",
  "icon": "🐶",
  "color": "#95E1D3",
  "type": "EXPENSE"
}
```

**Validation Rules**:

- `name`: Required, max 100 chars, PHẢI unique per user
- `icon`: Required, emoji or icon name
- `color`: Required, hex color format (#RRGGBB)
- `type`: Required, must be 'INCOME' or 'EXPENSE'

**Response 201 Created**:

```json
{
  "id": "cm4catcustom001",
  "name": "Thú cưng",
  "icon": "🐶",
  "color": "#95E1D3",
  "type": "EXPENSE",
  "isDefault": false,
  "createdAt": "2025-12-15T10:31:00.000Z"
}
```

**Errors**:

- `400 Bad Request`: Validation failed
- `409 Conflict`: Category name đã tồn tại cho user này

---

## PATCH /categories/:id

**Purpose**: Cập nhật custom category (KHÔNG cho phép edit default categories)

**Request Body** (all fields optional):

```json
{
  "name": "Chi phí thú cưng",
  "icon": "🐕",
  "color": "#88E1D3"
}
```

**Response 200 OK**: Updated category object

**Errors**:

- `400 Bad Request`: Validation failed hoặc trying to edit default category
- `404 Not Found`: Category không tồn tại

**Business Rule**: Khi update category name, tất cả transactions với category này sẽ hiển thị tên mới (FK relationship).

---

## DELETE /categories/:id

**Purpose**: Xóa custom category (KHÔNG cho phép xóa default categories)

**Response 200 OK**:

```json
{
  "message": "Đã xóa danh mục thành công"
}
```

**Errors**:

- `400 Bad Request`: Trying to delete default category
- `409 Conflict`: Category còn transactions (RESTRICT constraint)
- `404 Not Found`: Category không tồn tại

**Business Rule**: Không cho phép xóa category nếu còn transactions sử dụng nó. User phải move transactions sang category khác trước.

**Alternative** (Future): Chuyển tất cả transactions sang category "Khác" trước khi xóa.

---

## Business Logic Notes

1. **Default Categories**: Được seed khi setup database. Không thuộc về user nào (`userId = null`), `isDefault = true`.

2. **Custom Categories**: Thuộc về user cụ thể (`userId` set), `isDefault = false`.

3. **Unique Name Per User**: Mỗi user có thể có category "Pet Care" riêng. Constraint: `@@unique([userId, name])` trong Prisma schema.

4. **Immutable Default Categories**: Không cho phép edit/delete default categories. Enforce ở application layer.

5. **Category Icons**: Có thể là emoji (🍔) hoặc icon name từ icon library (lucide-react, phosphor-icons). Frontend render accordingly.

6. **Category Colors**: Hex format required (#FF6B6B). Used cho category pills, chart colors, etc.

## Frontend Usage Example

```typescript
// List categories
const { data: categories } = await getCategories({ type: "EXPENSE" });

// Create custom category
const newCategory = await createCategory({
  name: "Thú cưng",
  icon: "🐶",
  color: "#95E1D3",
  type: "EXPENSE",
});

// Update custom category
await updateCategory("cm4catcustom001", {
  name: "Chi phí thú cưng",
});

// Delete custom category (with confirmation)
if (confirm("Xóa danh mục này? Các giao dịch liên quan sẽ không bị xóa.")) {
  try {
    await deleteCategory("cm4catcustom001");
  } catch (error) {
    if (error.status === 409) {
      alert(
        "Không thể xóa danh mục còn giao dịch. Vui lòng chuyển giao dịch sang danh mục khác trước."
      );
    }
  }
}
```

## UI Component Suggestions

```typescript
// Category Selector Grid
<CategoryGrid>
  {categories.map(cat => (
    <CategoryButton
      key={cat.id}
      icon={cat.icon}
      name={cat.name}
      color={cat.color}
      onClick={() => selectCategory(cat.id)}
    />
  ))}
  <AddCategoryButton onClick={openCategoryForm} />
</CategoryGrid>

// Category Form Modal
<CategoryForm>
  <Input name="name" placeholder="Tên danh mục" />
  <EmojiPicker onSelect={setIcon} />
  <ColorPicker value={color} onChange={setColor} />
  <Select name="type" options={['INCOME', 'EXPENSE']} />
  <Button type="submit">Lưu</Button>
</CategoryForm>
```
