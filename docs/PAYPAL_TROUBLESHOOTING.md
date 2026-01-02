# PayPal Payment Errors - Troubleshooting Guide

## Common Errors and Solutions

### 1. "This PayPal account is associated with the merchant"
**Cause**: Using Business account instead of Personal account  
**Solution**: Use Personal sandbox account (sb-xxxxx@personal.example.com)

### 2. PayPal Button Doesn't Appear
**Cause**: Missing or incorrect `NEXT_PUBLIC_PAYPAL_CLIENT_ID`  
**Solution**: 
- Check `.env.local` has correct Client ID
- Rebuild: `npm run build`
- Restart: `pm2 restart neuroflow`

### 3. "Failed to create PayPal order"
**Possible Causes**:
- Invalid PayPal credentials
- Network/API connection issue
- Incorrect environment mode (sandbox vs live)

**Solutions**:
1. Verify credentials in `.env.local`:
   ```bash
   PAYPAL_MODE=sandbox
   PAYPAL_CLIENT_ID=your_actual_client_id
   PAYPAL_CLIENT_SECRET=your_actual_secret
   ```
2. Check server logs: `pm2 logs neuroflow`
3. Test API endpoint works

### 4. Payment Approved but Membership Not Activated
**Cause**: Capture order API failing or database issue  
**Solution**: Check server logs and database connection

### 5. "Invalid credentials" or "Authentication failed"
**Cause**: Wrong Client ID or Secret  
**Solution**: 
- Go to https://developer.paypal.com/dashboard/
- Verify you copied the correct credentials
- Make sure using Sandbox credentials in sandbox mode

## How to Debug

### Step 1: Check Browser Console
1. Open browser DevTools (F12)
2. Go to Console tab
3. Look for errors when clicking PayPal button
4. Common errors:
   - `NEXT_PUBLIC_PAYPAL_CLIENT_ID is not defined`
   - `Invalid client_id`
   - Network errors

### Step 2: Check Server Logs
```bash
pm2 logs neuroflow --lines 100
```

Look for:
- API errors
- PayPal SDK errors
- Database connection errors

### Step 3: Check Network Tab
1. Open DevTools → Network tab
2. Click PayPal button
3. Look for failed requests:
   - `/api/paypal/create-order` - Should return 200
   - `/api/paypal/capture-order` - Should return 200
4. Check response for error messages

### Step 4: Verify Environment Variables
```bash
# Check if variables are set
cat .env.local | grep PAYPAL

# Should show:
# PAYPAL_MODE=sandbox
# PAYPAL_CLIENT_ID=Ad7Hl4pYDRIpuH...
# PAYPAL_CLIENT_SECRET=EKYkOrwEQ_...
# NEXT_PUBLIC_PAYPAL_CLIENT_ID=Ad7Hl4pYDRIpuH...
```

### Step 5: Test API Endpoints Manually

**Test if you're logged in:**
```bash
curl http://localhost:9002/api/membership/status
```

**Check PayPal configuration:**
- Client ID should be ~80 characters
- Secret should be ~80 characters
- Both should start with letters (not numbers)

## Specific Error Messages

### "INSTRUMENT_DECLINED"
**Meaning**: PayPal declined the payment  
**Solution**: 
- Use different sandbox test account
- Check sandbox account has sufficient funds
- Try creating a new Personal sandbox account

### "PAYEE_ACCOUNT_RESTRICTED"
**Meaning**: Business account has restrictions  
**Solution**: 
- Verify Business account is active in sandbox
- Check account status in PayPal dashboard

### "INVALID_REQUEST"
**Meaning**: Request format is incorrect  
**Solution**: 
- Check server logs for details
- Verify plan prices are valid numbers
- Ensure currency code is correct (USD)

### "AUTHENTICATION_FAILURE"
**Meaning**: Invalid credentials  
**Solution**: 
- Double-check Client ID and Secret
- Ensure using Sandbox credentials
- Verify credentials are from same app

## Quick Fixes

### Fix 1: Clear Everything and Restart
```bash
# Clear Next.js cache
rm -rf .next

# Rebuild
npm run build

# Restart
pm2 restart neuroflow

# Hard refresh browser (Ctrl+Shift+R)
```

### Fix 2: Verify PayPal SDK Loading
Open browser console and check:
```javascript
// Should see PayPal SDK loaded
window.paypal
```

### Fix 3: Test with Different Browser
- Try incognito/private mode
- Try different browser
- Clear cookies and cache

## Still Having Issues?

### Collect This Information:

1. **Exact error message** (screenshot if possible)
2. **Browser console errors** (F12 → Console)
3. **Server logs**: 
   ```bash
   pm2 logs neuroflow --lines 50 --nostream
   ```
4. **Network request details** (F12 → Network → failed request)
5. **Environment check**:
   ```bash
   echo "Client ID length: $(echo $PAYPAL_CLIENT_ID | wc -c)"
   echo "Mode: $PAYPAL_MODE"
   ```

### Common Checklist:

- [ ] Using Personal sandbox account (not Business)
- [ ] Correct Client ID in `.env.local`
- [ ] `NEXT_PUBLIC_PAYPAL_CLIENT_ID` matches `PAYPAL_CLIENT_ID`
- [ ] Rebuilt after changing environment variables
- [ ] Restarted PM2 after rebuild
- [ ] Hard refreshed browser
- [ ] Logged in to your app (not just PayPal)
- [ ] PayPal sandbox account is active
- [ ] Using sandbox mode (`PAYPAL_MODE=sandbox`)

## Test Payment Flow

### Expected Flow:
1. ✅ Visit `/pricing`
2. ✅ Click "Select Basic Membership"
3. ✅ PayPal button appears
4. ✅ Click PayPal button
5. ✅ PayPal popup/redirect opens
6. ✅ Log in with Personal sandbox account
7. ✅ Review payment details
8. ✅ Click "Pay Now"
9. ✅ Redirected to `/payment/success`
10. ✅ Membership activated

### Where Did It Fail?
Note the step where the error occurred and check the corresponding section above.

---

**Need more help?** Share:
- The exact error message
- Browser console output
- Server logs
- Which step failed
