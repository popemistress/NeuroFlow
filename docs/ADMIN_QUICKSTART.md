# Admin Panel - Quick Start Guide

Get your admin panel up and running in 3 minutes.

## Step 1: Add Environment Variable

Add this line to your `.env.local` file:

```env
ADMIN_SETUP_KEY=your-secure-random-key-here
```

**Generate a secure key:**
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

## Step 2: Grant Admin Access

Choose one method:

### Method A: Web Interface (Easiest)
1. Make sure you have a registered user account
2. Visit: `http://178.128.128.110:9002/admin/setup` (or `http://localhost:9002/admin/setup` locally)
3. Enter your email and the setup key
4. Click "Grant Admin Access"

### Method B: Command Line
```bash
node scripts/setup-admin.js your-email@example.com
```

### Method C: MongoDB Shell
```javascript
db.users.updateOne(
  { email: "your-email@example.com" },
  { $set: { role: "admin", updatedAt: new Date() } }
)
```

## Step 3: Access Admin Panel

1. Sign in with your admin account
2. Click your profile picture in the sidebar
3. Select "Admin Panel" from the dropdown
4. Or visit directly: `http://178.128.128.110:9002/admin` (or `http://localhost:9002/admin` locally)

## What You Can Do

### Dashboard Overview
- View total users and active members
- Track total revenue
- Monitor RECRAFT usage and credits
- See growth metrics

### Manage Users
- Search and filter all users
- View user details (membership, credits, revenue)
- Track user registration dates
- See authentication providers

### Analytics
- Membership status breakdown
- Plan distribution (Basic, Premium, Pro)
- Top revenue users
- Payment history

### RECRAFT Tracking
- Top users by image generation
- Free and paid credit balances
- Total images generated per user

## Security Tips

✅ **Do:**
- Use a strong, random setup key
- Keep the setup key secret
- Use HTTPS in production
- Regularly audit admin access

❌ **Don't:**
- Commit the setup key to git
- Share the setup key publicly
- Leave the setup page accessible in production

## Troubleshooting

**"Unauthorized. Admin access required."**
- Ensure your user has `role: "admin"` in database
- Sign out and sign back in

**"Admin setup is not configured"**
- Add `ADMIN_SETUP_KEY` to `.env.local`
- Restart your dev server

**Can't see "Admin Panel" in dropdown**
- Verify your user has admin role
- Clear browser cache and refresh

## Next Steps

After setup:
1. ✅ Test the admin panel
2. ✅ Explore all tabs (Users, Analytics, RECRAFT)
3. ✅ Try searching and filtering users
4. ⚠️ Consider removing `/admin/setup` in production
5. 📖 Read `ADMIN_SETUP.md` for detailed documentation

## Support

- **Full Documentation**: `ADMIN_SETUP.md`
- **Implementation Details**: `ADMIN_PANEL_SUMMARY.md`
- **Environment Setup**: `ENV_ADMIN_SETUP.md`

---

**Ready?** Start with Step 1 above! 🚀
