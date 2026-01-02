# Admin Panel Setup Guide

This guide explains how to set up and use the admin panel for NeuroFlow.

## Features

The admin panel provides:

- **User Management**: View all registered users with their details
- **Membership Tracking**: Monitor active memberships, plans, and subscription status
- **RECRAFT Balance Tracking**: Track user credits (free and paid) and image generation usage
- **Revenue Analytics**: View total revenue, top-paying users, and payment history
- **Usage Metrics**: Monitor total users, active members, and growth trends
- **Search & Filtering**: Search users by name or email, filter by membership status

## Initial Setup

### 1. Add Environment Variable

Add the following to your `.env` or `.env.local` file:

```env
ADMIN_SETUP_KEY=your-secure-random-key-here
```

**Important**: Use a strong, random key. This protects the admin setup endpoint.

### 2. Create Your First Admin User

**Option A: Using the Setup Page (Recommended)**

1. Register a regular user account at `/auth/register`
2. Navigate to `/admin/setup`
3. Enter your user email and the `ADMIN_SETUP_KEY` from your .env file
4. Click "Grant Admin Access"

**Option B: Using MongoDB Directly**

Connect to your MongoDB database and update a user document:

```javascript
db.users.updateOne(
  { email: "your-email@example.com" },
  { $set: { role: "admin", updatedAt: new Date() } }
)
```

### 3. Access the Admin Panel

Once you have admin access:

1. Sign in with your admin account
2. Navigate to `/admin`
3. You'll see the full admin dashboard

## Admin Panel Sections

### Dashboard Overview

The main dashboard shows:
- **Total Users**: All registered users
- **Active Members**: Users with active memberships
- **Total Revenue**: Sum of all payments
- **Images Generated**: Total RECRAFT images created

### Users Tab

- View all users with pagination
- Search users by name or email
- See user details: role, membership, credits, revenue
- Track when users joined

### Analytics Tab

- **Membership Breakdown**: Distribution of membership statuses (active, inactive, cancelled, expired, none)
- **Plan Distribution**: Count of Basic, Premium, and Pro plans
- **Top Revenue Users**: Users who have paid the most

### RECRAFT Usage Tab

- **Top RECRAFT Users**: Users with most image generations
- View free credits and paid credits per user
- Track total images generated per user

## API Endpoints

The admin panel uses these protected API endpoints:

- `GET /api/admin/metrics` - Dashboard metrics and analytics
- `GET /api/admin/users` - List all users (with pagination and search)
- `GET /api/admin/user/[id]` - Get detailed user information
- `PATCH /api/admin/user/[id]` - Update user details (role, credits)
- `POST /api/admin/setup` - Initial admin setup (should be secured/removed after setup)

All endpoints require admin authentication and return 403 for non-admin users.

## Security Considerations

1. **Protect the Setup Key**: Never commit your `ADMIN_SETUP_KEY` to version control
2. **Remove Setup Page**: After initial setup, consider removing `/admin/setup` or adding additional security
3. **Monitor Admin Access**: Regularly review who has admin access
4. **Use HTTPS**: Always use HTTPS in production to protect admin sessions

## Granting Additional Admin Access

To grant admin access to another user:

1. Use the `/admin/setup` page with the setup key
2. Or use MongoDB directly to update the user's role to "admin"

## Revoking Admin Access

To revoke admin access from a user:

```javascript
db.users.updateOne(
  { email: "user@example.com" },
  { $set: { role: "user", updatedAt: new Date() } }
)
```

Or use the admin API:

```bash
curl -X PATCH http://localhost:3000/api/admin/user/[userId] \
  -H "Content-Type: application/json" \
  -d '{"role": "user"}'
```

## Troubleshooting

### "Unauthorized. Admin access required."

- Ensure your user account has `role: "admin"` in the database
- Sign out and sign back in to refresh your session

### "Admin setup is not configured"

- Add `ADMIN_SETUP_KEY` to your environment variables
- Restart your development server

### Can't access /admin

- Ensure you're signed in
- Check that your account has admin role
- Verify middleware is properly configured

## User Model Fields

The admin panel tracks these user fields:

```typescript
{
  name: string;
  email: string;
  role: 'user' | 'admin';
  provider: 'credentials' | 'google';
  membership: {
    status: 'active' | 'inactive' | 'cancelled' | 'expired';
    type: 'one-time' | 'subscription';
    plan: 'basic' | 'premium' | 'pro';
    // ... other membership fields
  };
  credits: {
    freeCredits: number;
    paidCredits: number;
    totalGenerated: number;
    lastReset: Date;
  };
  payments: Array<{
    amount: number;
    currency: string;
    status: string;
    date: Date;
  }>;
}
```

## Future Enhancements

Potential features to add:

- Export user data to CSV
- Send bulk emails to users
- Adjust user credits from admin panel
- View detailed payment history per user
- Analytics charts and graphs
- Activity logs and audit trail
- User impersonation for support
- Automated reports and alerts
