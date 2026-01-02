# Setup Checklist

Use this checklist to complete the setup after the recent changes.

## ☐ Step 1: Update Environment Variables

Edit `/home/yamz/sites/NeuroFlow/.env.local`:

```bash
nano .env.local
```

Update or add these variables:

```env
# Update NextAuth URL with new IP
NEXTAUTH_URL=http://178.128.128.110:9002

# Add Admin Setup Key (generate below)
ADMIN_SETUP_KEY=paste-generated-key-here

# Verify database is local
MONGODB_URI=mongodb://localhost:27017/neuroflow
```

Generate admin setup key:
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

**Status**: ☐ Not Started | ☐ In Progress | ☐ Complete

---

## ☐ Step 2: Update Google OAuth (if using)

1. ☐ Go to [Google Cloud Console](https://console.cloud.google.com/)
2. ☐ Navigate to **APIs & Services** → **Credentials**
3. ☐ Click on your OAuth 2.0 Client ID
4. ☐ Update **Authorized JavaScript origins**:
   - ☐ Remove: `http://159.89.146.28:9002`
   - ☐ Add: `http://178.128.128.110:9002`
5. ☐ Update **Authorized redirect URIs**:
   - ☐ Remove: `http://159.89.146.28:9002/api/auth/callback/google`
   - ☐ Add: `http://178.128.128.110:9002/api/auth/callback/google`
6. ☐ Click **Save**
7. ☐ Wait 5 minutes for changes to propagate

**Status**: ☐ Not Started | ☐ In Progress | ☐ Complete | ☐ Not Using Google OAuth

---

## ☐ Step 3: Rebuild Application

```bash
cd /home/yamz/sites/NeuroFlow
npm run build
```

**Status**: ☐ Not Started | ☐ In Progress | ☐ Complete

---

## ☐ Step 4: Restart Server

```bash
pm2 restart neuroflow
pm2 status
```

Verify status shows:
- ☐ Status: `online`
- ☐ Restarts: Should be low number
- ☐ Uptime: Should start counting

**Status**: ☐ Not Started | ☐ In Progress | ☐ Complete

---

## ☐ Step 5: Test Basic Access

Test these URLs in your browser:

- ☐ Homepage: `http://178.128.128.110:9002`
- ☐ Login: `http://178.128.128.110:9002/auth/login`
- ☐ Register: `http://178.128.128.110:9002/auth/register`

**Status**: ☐ Not Started | ☐ In Progress | ☐ Complete

---

## ☐ Step 6: Set Up Admin Access

Choose ONE method:

### Method A: Web Interface (Recommended)
1. ☐ Visit: `http://178.128.128.110:9002/admin/setup`
2. ☐ Enter your registered email
3. ☐ Enter the `ADMIN_SETUP_KEY` from `.env.local`
4. ☐ Click "Grant Admin Access"
5. ☐ Verify success message

### Method B: Command Line
```bash
cd /home/yamz/sites/NeuroFlow
node scripts/setup-admin.js your-email@example.com
```

### Method C: MongoDB Direct
```bash
mongosh neuroflow
db.users.updateOne(
  { email: "your-email@example.com" },
  { $set: { role: "admin", updatedAt: new Date() } }
)
```

**Status**: ☐ Not Started | ☐ In Progress | ☐ Complete

---

## ☐ Step 7: Test Admin Panel

1. ☐ Sign in with your admin account
2. ☐ Click profile picture in sidebar
3. ☐ Verify "Admin Panel" option appears
4. ☐ Click "Admin Panel"
5. ☐ Verify dashboard loads with metrics
6. ☐ Test "Users" tab
7. ☐ Test "Analytics" tab
8. ☐ Test "RECRAFT Usage" tab
9. ☐ Test search functionality

**Status**: ☐ Not Started | ☐ In Progress | ☐ Complete

---

## ☐ Step 8: Test Authentication

### Email/Password
- ☐ Register new test user
- ☐ Login with test user
- ☐ Logout
- ☐ Login again

### Google OAuth (if configured)
- ☐ Click "Sign in with Google"
- ☐ Select Google account
- ☐ Grant permissions
- ☐ Verify redirect to dashboard

### Protected Routes
- ☐ Logout
- ☐ Try accessing `/manual` (should redirect to login)
- ☐ Login
- ☐ Verify redirect back to `/manual`

**Status**: ☐ Not Started | ☐ In Progress | ☐ Complete

---

## ☐ Step 9: Security Cleanup (Optional)

After admin setup is complete:

1. ☐ Consider removing `/admin/setup` route in production
2. ☐ Or remove `ADMIN_SETUP_KEY` from `.env.local`
3. ☐ Verify only authorized users have admin role
4. ☐ Review admin access logs

**Status**: ☐ Not Started | ☐ In Progress | ☐ Complete | ☐ Will Do Later

---

## ☐ Step 10: Documentation Review

Familiarize yourself with:

- ☐ `ADMIN_QUICKSTART.md` - Quick admin setup
- ☐ `ADMIN_SETUP.md` - Detailed admin guide
- ☐ `IP_ADDRESS_UPDATE.md` - IP change details
- ☐ `CHANGES_SUMMARY.md` - All recent changes
- ☐ `QUICK_REFERENCE.md` - Common commands

**Status**: ☐ Not Started | ☐ In Progress | ☐ Complete

---

## Troubleshooting

### Issue: Can't access at new IP
```bash
# Check if server is running
pm2 status

# Check logs
pm2 logs neuroflow --lines 50

# Restart if needed
pm2 restart neuroflow
```

### Issue: Admin setup page shows 404
```bash
# Verify middleware changes
cat src/middleware.ts | grep "admin/setup"

# Should see: '/admin/setup' in publicRoutes array
```

### Issue: Google OAuth not working
- Wait 5-10 minutes after updating Google Console
- Clear browser cache and cookies
- Verify redirect URI matches exactly
- Check `.env.local` has correct `NEXTAUTH_URL`

### Issue: Admin panel shows "Access Denied"
```bash
# Check user role in MongoDB
mongosh neuroflow
db.users.findOne({ email: "your-email@example.com" }, { role: 1 })

# Should show: role: "admin"
```

### Issue: Environment variables not loading
```bash
# Rebuild and restart
npm run build
pm2 restart neuroflow

# Verify .env.local exists
ls -la .env.local
```

---

## Quick Commands Reference

```bash
# Check server status
pm2 status

# View logs
pm2 logs neuroflow

# Restart server
pm2 restart neuroflow

# Rebuild application
npm run build

# Check MongoDB
sudo systemctl status mongod

# Check nginx
sudo systemctl status nginx

# Test URL
curl http://localhost:9002
```

---

## Completion Status

**Overall Progress**: _____ / 10 steps complete

**Date Started**: _____________

**Date Completed**: _____________

**Notes**:
_____________________________________________
_____________________________________________
_____________________________________________

---

## Next Steps After Setup

Once everything is working:

1. ☐ Remove or secure the `/admin/setup` endpoint
2. ☐ Set up SSL/HTTPS with Let's Encrypt
3. ☐ Configure domain DNS if using custom domain
4. ☐ Set up automated backups for MongoDB
5. ☐ Configure monitoring and alerts
6. ☐ Review security best practices
7. ☐ Test all features thoroughly
8. ☐ Document any custom configurations

---

**Need Help?**
- Check `ADMIN_SETUP.md` for detailed instructions
- Check `IP_ADDRESS_UPDATE.md` for IP-related issues
- Check `CHANGES_SUMMARY.md` for overview of all changes
