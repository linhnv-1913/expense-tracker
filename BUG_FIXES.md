# Bug Report: Transaction Data Not Saving to DB

## Issues Identified & Fixed

### 1. ✅ Missing GET /transactions/recent endpoint

**Problem**: Frontend calls `/transactions/recent` to fetch recent transactions, but endpoint doesn't exist
**Status**: FIXED - Added endpoint in TransactionsController

### 2. ✅ JWT Strategy returning wrong user object

**Problem**: JWT strategy was returning entire user object, but decorator expects object with `id` property
**Status**: FIXED - Now returns `{ id, email }` instead of full user object

### 3. ✅ Missing FAB component in layout

**Problem**: FAB (Floating Action Button) was removed from app layout
**Status**: FIXED - Restored FAB component

## Remaining Issues to Verify

### 4. Database Seeding

- [ ] Check if default categories are seeded
- [ ] Verify user creation works correctly
- [ ] Ensure database migrations are applied

### 5. Authentication Flow

- [ ] Verify JWT token is being sent with requests
- [ ] Check if token is stored in localStorage correctly
- [ ] Test Google OAuth callback URL is correct

### 6. API Request Debugging

- [ ] Monitor browser Network tab when creating transaction
- [ ] Check backend logs for create request
- [ ] Verify request payload matches DTO requirements

## Next Steps

1. Run `pnpm prisma migrate dev` to ensure database is up to date
2. Run seed script: `pnpm prisma db seed`
3. Restart backend server
4. Test creating transaction again with browser DevTools Network tab open
5. Check backend logs for error messages
