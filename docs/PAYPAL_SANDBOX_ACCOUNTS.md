# PayPal Sandbox Test Accounts Guide

## The Issue You're Seeing

**Error**: "This PayPal account is associated with the merchant you're trying to pay."

**Cause**: You're trying to pay with the Business/Merchant account instead of a Personal/Buyer account.

## Solution: Use the Correct Account Type

### Account Types in PayPal Sandbox

1. **Business Account** (Merchant)
   - This is YOUR account that RECEIVES payments
   - Email usually: `sb-xxxxx@business.example.com`
   - ❌ Cannot use this to make test purchases

2. **Personal Account** (Buyer/Customer)
   - This is the TEST CUSTOMER account that MAKES payments
   - Email usually: `sb-xxxxx@personal.example.com`
   - ✅ Use this to make test purchases

## How to Get Your Personal Test Account

### Step 1: Go to PayPal Developer Dashboard
https://developer.paypal.com/dashboard/accounts

### Step 2: Find Your Personal Account
Look for an account with:
- **Type**: Personal
- **Email**: Usually ends with `@personal.example.com`

### Step 3: View Account Credentials
1. Click on the Personal account
2. Click "View/Edit Account"
3. You'll see:
   - **Email**: The login email
   - **Password**: The password to use
   - **System Generated Password**: Usually shown in the details

### Step 4: Use These Credentials
When the PayPal popup appears:
1. Use the **Personal account email**
2. Use the **Personal account password**
3. Complete the test payment

## Quick Reference

```
BUSINESS ACCOUNT (Merchant - Don't use for payments)
Email: sb-xxxxx@business.example.com
Purpose: Receives payments (your account)

PERSONAL ACCOUNT (Buyer - Use this!)
Email: sb-xxxxx@personal.example.com  
Purpose: Makes payments (test customer)
```

## If You Don't Have a Personal Account

PayPal should have created one automatically, but if not:

1. Go to https://developer.paypal.com/dashboard/accounts
2. Click "Create Account"
3. Select:
   - **Account Type**: Personal
   - **Country**: Your country
4. Click "Create"
5. Use the generated credentials

## Testing Your Payment

1. Go to http://localhost:9002/pricing
2. Click "Select Basic Membership"
3. Click the PayPal button
4. **Log in with PERSONAL account** (sb-xxxxx@personal.example.com)
5. Complete the payment
6. You should be redirected to success page

## Common Mistakes

❌ Using Business account email to pay
✅ Using Personal account email to pay

❌ Using your real PayPal account
✅ Using sandbox test accounts

❌ Using production credentials in sandbox
✅ Using sandbox credentials in sandbox mode

## Need Help?

If you still can't find your Personal account:
1. Check all accounts at https://developer.paypal.com/dashboard/accounts
2. Look for "Type: Personal"
3. Create a new Personal account if needed
4. Make sure you're in "Sandbox" mode, not "Live"

---

**Remember**: Business account = Merchant (receives money)  
**Personal account** = Customer (pays money) ← **Use this one!**
