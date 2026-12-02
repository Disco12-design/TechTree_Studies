# 🛒 Checkout Flow - Student & Premium Subscriptions

## How It Works Now (After Fix)

### Complete Payment Flow:

```
1. User on Pricing Page
   ↓
2. Clicks "Get Student Pro" or "Get Premium"
   ↓
3. Backend creates payment with these fields:
   - merchant_id: 10059456 (your PayFast ID)
   - merchant_key: x7cbv6sf0rdul
   - amount: R 149.00 (Student) or R 299.00 (Premium)
   - subscription_type: 1 (recurring)
   - email_confirmation: 1 ← (THIS ENABLES CHECKOUT FORM!)
   ↓
4. Frontend creates hidden form with all fields
   ↓
5. Form auto-submits to PayFast:
   https://sandbox.payfast.co.za/eng/process
   ↓
6. User sees PayFast Checkout Page
   ✓ Payment summary
   ✓ Payment method selection (Credit & Cheque card)
   ✓ Card details input form
   ↓
7. User enters card information:
   - Card number
   - Expiry date
   - CVC
   ↓
8. User clicks "Complete Payment"
   ↓
9. PayFast processes payment
   ↓
10. PayFast sends webhook to your backend:
    POST http://localhost:5000/api/billing/notify
    ↓
11. Backend updates database:
    - Mark payment as "complete"
    - Update user subscription to "active"
    - Store PayFast token for recurring billing
    ↓
12. User redirected back to your app:
    http://localhost:3000/pricing-billing?status=success
    ↓
13. User can access premium content!
```

---

## Testing the Checkout Flow

### Step 1: Start Backend
```bash
cd backend
npm run dev
```
Expected output: `Server running on port 5000`

### Step 2: Start Frontend
```bash
cd frontend
npm run dev
```
Expected output: `Ready in X.XXs`

### Step 3: Test Payment
1. Go to `http://localhost:3000/pricing-billing`
2. Click **"Get Student Pro"** or **"Get Premium"**
3. You should be redirected to PayFast sandbox
4. Enter test card details:
   - **Visa**: 4111111111111111
   - **Mastercard**: 5555555555554444
   - Any future expiry date
   - Any 3-digit CVC
5. Click **"Complete Payment"**
6. Should see success message and be redirected back

---

## PayFast Sandbox Details

| Setting | Value |
|---------|-------|
| Merchant ID | 10059456 |
| Merchant Key | x7cbv6sf0rdul |
| Passphrase | TechTree2026Pass |
| URL | https://sandbox.payfast.co.za/eng/process |
| Environment | Testing/Sandbox |

---

## Key Fields Being Sent

```javascript
{
  "merchant_id": "10059456",
  "merchant_key": "x7cbv6sf0rdul",
  "return_url": "http://localhost:3000/pricing-billing?status=success",
  "cancel_url": "http://localhost:3000/pricing-billing?status=cancelled",
  "notify_url": "http://localhost:5000/api/billing/notify",
  "name_first": "User's First Name",
  "name_last": "User's Last Name",
  "email_address": "user@example.com",
  "m_payment_id": "unique-payment-id",
  "amount": "149.00",
  "item_name": "TechTree Student",
  "item_description": "TechTree Student - Monthly Subscription",
  "subscription_type": 1,
  "recurring_amount": "149.00",
  "frequency": 3,
  "cycles": 0,
  "email_confirmation": 1,  ← CRITICAL (enables checkout form)
  "signature": "md5-hash-of-all-fields"
}
```

---

## Troubleshooting

### ❌ Checkout form not showing?
- Clear browser cache (Ctrl+Shift+Delete)
- Ensure `email_confirmation: 1` is in form fields
- Check DevTools Network tab to see POST data

### ❌ Payment not processing?
- Check backend console for errors
- Verify PayFast credentials in .env
- Ensure webhook URL is accessible (localhost won't work in production)

### ❌ User not redirected after payment?
- Check PayFast webhook logs
- Verify `return_url` is correct
- Ensure Firebase is configured

---

## Recurring Payment Logic

**After first payment completes:**

1. PayFast generates a **token** for future billing
2. Backend stores it: `payfastToken: "pf_token_123"`
3. Next recurring billing (3 months later):
   - PayFast auto-charges using stored token
   - No user intervention needed
   - Webhook updates payment status

---

## Production Checklist

- [ ] Update `PAYFAST_URL` to live PayFast (not sandbox)
- [ ] Update `BACKEND_URL` to your production domain
- [ ] Test with real payment method
- [ ] Enable email notifications
- [ ] Monitor webhook responses
- [ ] Add payment receipts email
- [ ] Test subscription renewal logic
