import crypto from "crypto";
import { clerkClient } from "@clerk/express";
import { FieldValue } from "firebase-admin/firestore";
import { db } from "../config/firebase.js";

const PAYMENTS_COLLECTION = "payments";
const USERS_COLLECTION = "users";

// Prices live on the server so the client can never change the amount
const PLANS = {
  student: { name: "TechTree Student", amount: 149 },
  premium: { name: "TechTree Premium", amount: 299 },
};

const encode = (value) =>
  encodeURIComponent(String(value).trim()).replace(/%20/g, "+");

// PayFast needs the fields in the order they are sent, not sorted
const buildSignature = (fields) => {
  const passphrase = process.env.PAYFAST_PASSPHRASE;
  let query = Object.entries(fields)
    .filter(([, value]) => value !== undefined && value !== null && value !== "")
    .map(([key, value]) => `${key}=${encode(value)}`)
    .join("&");

  if (passphrase) query += `&passphrase=${encode(passphrase)}`;
  return crypto.createHash("md5").update(query).digest("hex");
};

const isPublicUrl = (url) => Boolean(url) && !/localhost|127\.0\.0\.1/.test(url);

export const createSubscriptionPayment = async (req, res) => {
  try {
    const plan = PLANS[req.body?.plan];
    if (!plan) {
      return res.status(400).json({ error: "Invalid plan" });
    }

    const user = await clerkClient.users.getUser(req.userId);
    const email = user.primaryEmailAddress?.emailAddress
      ?? user.emailAddresses?.[0]?.emailAddress;

    const paymentId = crypto.randomUUID();
    const frontendUrl = process.env.FRONTEND_URL;
    const backendUrl = process.env.BACKEND_URL;
    const amount = plan.amount.toFixed(2);

    const fields = {
      merchant_id: process.env.PAYFAST_MERCHANT_ID,
      merchant_key: process.env.PAYFAST_MERCHANT_KEY,
      return_url: `${frontendUrl}/pricing-billing?status=success`,
      cancel_url: `${frontendUrl}/pricing-billing?status=cancelled`,
      notify_url: isPublicUrl(backendUrl)
        ? `${backendUrl}/api/billing/notify`
        : undefined,
      name_first: user.firstName || "Student",
      name_last: user.lastName || undefined,
      email_address: email,
      m_payment_id: paymentId,
      amount,
      item_name: plan.name,
      item_description: `${plan.name} - Monthly Subscription`,
      custom_str1: req.userId,
      custom_str2: req.body.plan,
      subscription_type: 1,
      recurring_amount: amount,
      frequency: 3,
      cycles: 0,
      email_confirmation: 1,
    };

    fields.signature = buildSignature(fields);

    await db.collection(PAYMENTS_COLLECTION).doc(paymentId).set({
      userId: req.userId,
      plan: req.body.plan,
      amount: plan.amount,
      status: "pending",
      createdAt: FieldValue.serverTimestamp(),
    });

    const cleanFields = Object.fromEntries(
      Object.entries(fields).filter(([, value]) => value !== undefined && value !== ""),
    );

    console.log("Payment created:", {
      paymentId,
      plan: req.body.plan,
      amount,
      fieldsCount: Object.keys(cleanFields).length,
      hasSignature: !!cleanFields.signature,
      hasEmailConfirmation: cleanFields.email_confirmation === 1,
    });

    return res.json({
      success: true,
      data: { url: process.env.PAYFAST_URL, fields: cleanFields },
    });
  } catch (error) {
    console.error("createSubscriptionPayment error:", error);
    return res.status(500).json({ error: "Could not start payment" });
  }
};

// PayFast calls this after a payment. Always answer 200 once the data is read.
export const handleNotify = async (req, res) => {
  res.sendStatus(200);

  try {
    const { signature, ...fields } = req.body;

    if (buildSignature(fields) !== signature) {
      console.error("ITN rejected: bad signature");
      return;
    }

    const validation = await fetch(process.env.PAYFAST_VALIDATE_URL, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams(req.body).toString(),
    });
    if ((await validation.text()).trim() !== "VALID") {
      console.error("ITN rejected: PayFast did not validate");
      return;
    }

    const paymentRef = db.collection(PAYMENTS_COLLECTION).doc(fields.m_payment_id);
    const payment = await paymentRef.get();
    if (!payment.exists) {
      console.error("ITN rejected: unknown payment");
      return;
    }

    const { userId, plan, amount } = payment.data();
    if (Math.abs(Number(fields.amount_gross) - amount) > 0.01) {
      console.error("ITN rejected: amount mismatch");
      return;
    }

    const userRef = db.collection(USERS_COLLECTION).doc(userId);

    if (fields.payment_status === "COMPLETE") {
      await paymentRef.update({
        status: "complete",
        pfPaymentId: fields.pf_payment_id,
        updatedAt: FieldValue.serverTimestamp(),
      });
      await userRef.set(
        {
          plan,
          subscriptionStatus: "active",
          payfastToken: fields.token || null,
          updatedAt: FieldValue.serverTimestamp(),
        },
        { merge: true },
      );
    } else if (fields.payment_status === "CANCELLED") {
      await paymentRef.update({ status: "cancelled" });
      await userRef.set(
        { plan: "personal", subscriptionStatus: "cancelled" },
        { merge: true },
      );
    }
  } catch (error) {
    console.error("handleNotify error:", error);
  }
};
