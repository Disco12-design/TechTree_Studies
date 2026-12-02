# 🛠️ Checkout Not Showing - Debugging Guide

## What Was Fixed

### Backend Changes (`PriceBilling.js`):
✅ Added `email_confirmation: 1` - **CRITICAL** to show checkout form
✅ Added `item_description` - Provides better payment info
✅ Added logging to track payment creation

### Frontend Changes (`pricing-billing/page.tsx`):
✅ Improved error handling with better logging
✅ Added response validation
✅ Added small delay before form submission
✅ Hidden form visibility while loading

---

## How to Test the Checkout

### Step 1: Verify Backend is Running
```bash
cd backend
npm run dev
```
Expected output: `Backend server running on http://localhost:5000`

### Step 2: Verify Frontend is Running
```bash
cd frontend
npm run dev
```
Expected output: `Ready in X.XXs`

### Step 3: Test the Payment Flow

1. **Go to pricing page**: http://localhost:3000/pricing-billing

2. **Sign in first** (if not already signed in)

3. **Click "Get Student Pro"** or **"Get Premium"**
   - Should see "REDIRECTING..." button
   - Should NOT see red error message

4. **Wait for redirect to PayFast**
   - You'll be taken to: `https://sandbox.payfast.co.za/eng/process`
   - Should see payment summary with **"You have a balance of R..."**

5. **Look for "Credit & Cheque card" button**
   - If you see this → Click it
   - If you DON'T see this → Checkout is not loading (see troubleshooting below)

6. **Enter test card details** (after clicking payment method):
   - Card: `4111111111111111` (Visa test card)
   - Expiry: Any future date (e.g., 12/27)
   - CVC: Any 3 digits (e.g., 123)

7. **Click "Complete Payment"**

8. **Wait for redirect back** to `http://localhost:3000/pricing-billing?status=success`

---

## Troubleshooting

### ❌ Checkout Form Not Showing?

**Check 1: Backend Logs**
```bash
# Look for this in backend console:
Payment created: {
  hasEmailConfirmation: true,  ← Should be TRUE
  hasSignature: true,
  ...
}
```

**Check 2: Browser Console**
Press `F12` → Console tab:
- Should NOT see any red errors
- Should see network request to `/api/billing/create-payment`

**Check 3: DevTools Network Tab**
1. Press `F12` → Network tab
2. Click Subscribe button
3. Look for POST request to `/api/billing/create-payment`
4. Click on it, see Response:
   ```json
   {
     "success": true,
     "data": {
       "url": "https://sandbox.payfast.co.za/eng/process",
       "fields": { ... all payment fields ... }
     }
   }
   ```

**Check 4: PayFast Form Submission**
1. Open DevTools
2. Add a breakpoint in the form submission code
3. Verify all hidden input fields are present:
   - `merchant_id`, `merchant_key`, `email_confirmation`, etc.

---

## Common Issues & Fixes

| Problem | Solution |
|---------|----------|
| "Please sign in before subscribing" | Sign in with Clerk first |
| "Could not start payment" error | Backend not running or error in console |
| Blank PayFast page | Missing `email_confirmation` field |
| "Invalid merchant" error | Check PAYFAST_MERCHANT_ID in .env |
| Signature validation error | Check PAYFAST_PASSPHRASE in .env |
| Timeout when clicking subscribe | Backend is processing, wait a few seconds |

---

## Environment Variables Check

Verify these are in your `.env`:

```env
PAYFAST_MERCHANT_ID=10059456          ✓
PAYFAST_MERCHANT_KEY=x7cbv6sf0rdul    ✓
PAYFAST_PASSPHRASE=TechTree2026Pass   ✓
PAYFAST_URL=https://sandbox.payfast.co.za/eng/process
PAYFAST_VALIDATE_URL=https://sandbox.payfast.co.za/eng/query/validate
```

---

## Test Credentials

| Field | Value |
|-------|-------|
| Sandbox URL | `https://sandbox.payfast.co.za` |
| Merchant ID | 10059456 |
| Merchant Key | x7cbv6sf0rdul |
| Passphrase | TechTree2026Pass |
| Test Card (Visa) | 4111111111111111 |
| Test Card (Mastercard) | 5555555555554444 |
| Expiry | Any future date |
| CVC | Any 3 digits |

---

## Field Verification

The form should include these fields (with examples):

```javascript
{
  merchant_id: "10059456",
  merchant_key: "x7cbv6sf0rdul",
  return_url: "http://localhost:3000/pricing-billing?status=success",
  cancel_url: "http://localhost:3000/pricing-billing?status=cancelled",
  notify_url: "http://localhost:5000/api/billing/notify",
  name_first: "User's First Name",
  name_last: "User's Last Name",
  email_address: "user@example.com",
  m_payment_id: "uuid-string",
  amount: "149.00",
  item_name: "TechTree Student",
  item_description: "TechTree Student - Monthly Subscription",
  subscription_type: 1,
  recurring_amount: "149.00",
  frequency: 3,
  cycles: 0,
  email_confirmation: 1,        ← CRITICAL (shows checkout form)
  custom_str1: "user-id",
  custom_str2: "student",
  signature: "md5-hash"
}
```

---

## Success Indicators

✅ User is redirected to PayFast
✅ PayFast page shows payment summary (R 149.00 or R 299.00)
✅ User can select payment method
✅ User can enter card details
✅ Payment processes
✅ User redirected back with `?status=success`

---

## Still Not Working?

1. **Clear browser cache**: Ctrl+Shift+Delete
2. **Restart both servers**: Backend and Frontend
3. **Check all three files**:
   - Backend: `backend/Controllers/PriceBilling.js` (should have `email_confirmation: 1`)
   - Frontend: `frontend/app/pricing-billing/page.tsx` (should have improved error handling)
   - Environment: `backend/.env` (all PayFast credentials)
4. **Look at console logs** in both browser and terminal
5. **Test with the test script**: `node backend/test-payment-endpoint.js`
