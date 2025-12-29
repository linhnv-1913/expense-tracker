# API Contracts: Authentication

**Base URL**: `/api/auth`
**Purpose**: Authentication endpoints cho Google OAuth và session management

## Endpoints

### POST /auth/google

**Purpose**: Initiate Google OAuth flow

**Request**:

```http
POST /api/auth/google
Content-Type: application/json

{
  "token": "google_id_token_here"
}
```

**Request Body Schema**:

```typescript
{
  token: string; // Google ID token từ frontend OAuth flow
}
```

**Response 200 OK**:

```json
{
  "user": {
    "id": "cm4abc123def",
    "email": "user@example.com",
    "name": "John Doe",
    "avatar": "https://lh3.googleusercontent.com/...",
    "currency": "VND"
  },
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Response Schema**:

```typescript
{
  user: {
    id: string;
    email: string;
    name: string;
    avatar: string | null;
    currency: string;
  }
  accessToken: string; // JWT, expires in 15 minutes
  refreshToken: string; // JWT, expires in 7 days
}
```

**Errors**:

- `400 Bad Request`: Invalid token
- `401 Unauthorized`: Token verification failed
- `500 Internal Server Error`: Server error

**Error Response Schema**:

```json
{
  "statusCode": 400,
  "message": "Token không hợp lệ",
  "error": "Bad Request"
}
```

---

### GET /auth/me

**Purpose**: Lấy thông tin user hiện tại (authenticated)

**Request**:

```http
GET /api/auth/me
Authorization: Bearer <access_token>
```

**Headers Required**:

- `Authorization: Bearer {accessToken}`

**Response 200 OK**:

```json
{
  "id": "cm4abc123def",
  "email": "user@example.com",
  "name": "John Doe",
  "avatar": "https://lh3.googleusercontent.com/...",
  "currency": "VND"
}
```

**Response Schema**:

```typescript
{
  id: string;
  email: string;
  name: string;
  avatar: string | null;
  currency: string;
}
```

**Errors**:

- `401 Unauthorized`: Missing or invalid token
- `404 Not Found`: User không tồn tại

---

### POST /auth/refresh

**Purpose**: Refresh access token khi hết hạn

**Request**:

```http
POST /api/auth/refresh
Content-Type: application/json

{
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Request Body Schema**:

```typescript
{
  refreshToken: string;
}
```

**Response 200 OK**:

```json
{
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Response Schema**:

```typescript
{
  accessToken: string; // New access token, expires in 15 minutes
  refreshToken: string; // New refresh token, expires in 7 days
}
```

**Errors**:

- `401 Unauthorized`: Invalid or expired refresh token

---

### POST /auth/logout

**Purpose**: Logout user (invalidate tokens)

**Request**:

```http
POST /api/auth/logout
Authorization: Bearer <access_token>
```

**Headers Required**:

- `Authorization: Bearer {accessToken}`

**Response 200 OK**:

```json
{
  "message": "Đăng xuất thành công"
}
```

**Errors**:

- `401 Unauthorized`: Invalid token

---

## Authentication Flow

### 1. Login Flow

```
Frontend                    Backend                    Google
   │                          │                          │
   │  (1) Initiate OAuth      │                          │
   ├─────────────────────────────────────────────────────>
   │                          │                          │
   │  (2) Redirect to consent │                          │
   <──────────────────────────────────────────────────────┤
   │                          │                          │
   │  (3) User consents       │                          │
   ├─────────────────────────────────────────────────────>
   │                          │                          │
   │  (4) ID Token            │                          │
   <──────────────────────────────────────────────────────┤
   │                          │                          │
   │  (5) POST /auth/google   │                          │
   ├─────────────────────────>│                          │
   │                          │  (6) Verify token        │
   │                          ├─────────────────────────>│
   │                          │  (7) Token valid         │
   │                          <──────────────────────────┤
   │                          │  (8) Create/update user  │
   │                          │  (9) Generate JWT        │
   │  (10) Return user + JWT  │                          │
   <──────────────────────────┤                          │
   │                          │                          │
   │  (11) Store tokens       │                          │
   │       (HTTP-only cookie  │                          │
   │        or localStorage)  │                          │
```

### 2. Authenticated Request Flow

```
Frontend                    Backend
   │                          │
   │  (1) API Request         │
   │      + Access Token      │
   ├─────────────────────────>│
   │                          │  (2) Verify JWT
   │                          │  (3) Extract user ID
   │                          │  (4) Process request
   │  (5) Response            │
   <──────────────────────────┤
```

### 3. Token Refresh Flow

```
Frontend                    Backend
   │                          │
   │  (1) Access Token        │
   │      expired (401)       │
   ├─────────────────────────>│
   │  (2) 401 Unauthorized    │
   <──────────────────────────┤
   │                          │
   │  (3) POST /auth/refresh  │
   │      + Refresh Token     │
   ├─────────────────────────>│
   │                          │  (4) Verify refresh token
   │                          │  (5) Generate new tokens
   │  (6) New Access Token    │
   │      + Refresh Token     │
   <──────────────────────────┤
   │                          │
   │  (7) Retry original      │
   │      request             │
   ├─────────────────────────>│
   │  (8) Success response    │
   <──────────────────────────┤
```

## Security Notes

1. **Token Storage**:

   - Option 1 (Recommended): HTTP-only cookies (secure, httpOnly, sameSite)
   - Option 2: localStorage (vulnerable to XSS but easier implementation)

2. **Token Expiry**:

   - Access Token: 15 minutes (short-lived)
   - Refresh Token: 7 days (long-lived)

3. **CORS**:

   - Backend PHẢI whitelist frontend origin
   - Credentials: true (cho HTTP-only cookies)

4. **Rate Limiting**:

   - Login endpoint: 5 requests per minute per IP
   - Refresh endpoint: 10 requests per minute per user

5. **JWT Payload**:

```typescript
{
  sub: string; // User ID
  email: string; // User email
  iat: number; // Issued at timestamp
  exp: number; // Expiration timestamp
  type: "access" | "refresh";
}
```

## Frontend Implementation Example

```typescript
// lib/api.ts
export async function loginWithGoogle(idToken: string) {
  const response = await fetch("/api/auth/google", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ token: idToken }),
    credentials: "include", // Include HTTP-only cookies
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message);
  }

  return response.json();
}

export async function getCurrentUser() {
  const response = await fetch("/api/auth/me", {
    headers: {
      Authorization: `Bearer ${getAccessToken()}`,
    },
    credentials: "include",
  });

  if (response.status === 401) {
    // Try refresh
    await refreshAccessToken();
    // Retry
    return getCurrentUser();
  }

  return response.json();
}
```

## Backend Implementation Notes (NestJS)

### JWT Strategy

```typescript
// auth/strategies/jwt.strategy.ts
@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor() {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: process.env.JWT_SECRET,
    });
  }

  async validate(payload: JwtPayload) {
    // payload = decoded JWT
    return { userId: payload.sub, email: payload.email };
  }
}
```

### Auth Guard

```typescript
// auth/guards/jwt-auth.guard.ts
@Injectable()
export class JwtAuthGuard extends AuthGuard("jwt") {
  handleRequest(err, user, info) {
    if (err || !user) {
      throw new UnauthorizedException("Token không hợp lệ hoặc đã hết hạn");
    }
    return user;
  }
}
```

### Protected Endpoint Example

```typescript
@Controller("transactions")
export class TransactionsController {
  @UseGuards(JwtAuthGuard)
  @Get()
  async findAll(@CurrentUser() user: User) {
    // user được inject từ JWT payload
    return this.transactionsService.findAll(user.id);
  }
}
```
