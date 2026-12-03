import crypto from "crypto";
import { clerkClient } from "@clerk/express";
import { FieldValue } from "firebase-admin/firestore";
import { db } from "../config/firebase.js";

const PAYMENTS_COLLECTION = "payments";
const USERS_COLLECTION = "users";
const PAYSTACK_API = "https://api.paystack.co";

const PLANS = {
  student: { name: "TechTree Student", amount: 149 },
  premium: { name: "TechTree Premium", amount: 299 },
};

const paystackHeaders = () => ({
  Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`,
  "Content-Type": "application/json",
});

const getPaystackSecret = () => {
  const secret = process.env.PAYSTACK_SECRET_KEY?.trim();
  if (!secret || secret.includes("replace")) {
    throw new Error("PAYSTACK_SECRET_KEY is not configured");
  }
  return secret;
};

const createSubscriptionPayment = async (req, res) => {
  try {
    const plan = PLANS[req.body?.plan];
    if (!plan) {
      return ({ error: "Invalid plan" });
    }

    getPaystackSecret();

    const user = await clerkClient.users.getUser(req.userId);
    const email =
      user.primaryEmailAddress?.emailAddress ??
      user.emailAddresses?.[0]?.emailAddress;

    if (!email) {
      return res.status(400).json({ error: "The signed-in user has no email address" });
    }

    const reference = `TT-${crypto.randomUUID()}`;
    const frontendUrl = process.env.FRONTEND_URL?.replace(/\/+$/, "");
    const callbackUrl = `${frontendUrl}/pricing-billing?status=success`;

    const response = await fetch(`${PAYSTACK_API}/transaction/initialize`, {
      method: "POST",
      headers: paystackHeaders(),
      body: JSON.stringify({
        email,
        amount: plan.amount * 100,
        currency: "ZAR",
        reference,
        callback_url: callbackUrl,
        channels: ["card"],
        metadata: {
          userId: req.userId,
          plan: req.body.plan,
          planName: plan.name,
        },
      }),
    });

    const result = await response.json();
    if (!response.ok || !result.status) {
      console.error("Paystack initialization failed:", result);
      return res.status(502).json({
        error: result.message || "Could not initialize Paystack payment",
      });
    }

    await db.collection(PAYMENTS_COLLECTION).doc(reference).set({
      userId: req.userId,
      plan: req.body.plan,
      amount: plan.amount,
      status: "pending",
      paystackReference: reference,
      createdAt: FieldValue.serverTimestamp(),
    });

    return res.json({
      data: {
        authorizationUrl: result.data.authorization_url,
        reference,
      },
    });
  } catch (error) {
    console.error("createSubscriptionPayment error:", error);
    return res.status(500).json({ error: "Could not start payment" });
  }
};

const verifySubscriptionPayment = async (req, res) => {
  try {
    const reference = String(req.params.reference || "");
    if (!reference) {
      return res.status(400).json({ error: "Payment reference is required" });
    }

    getPaystackSecret();

    const response = await fetch(
      `${PAYSTACK_API}/transaction/verify/${encodeURIComponent(reference)}`,
      {
        headers: paystackHeaders(),
      },
    );
    const result = await response.json();

    if (!response.ok || !result.status) {
      return res.status(502).json({
        error: result.message || "Could not verify Paystack payment",
      });
    }

    const transaction = result.data;
    const metadata = transaction.metadata || {};
    if (metadata.userId !== req.userId) {
      return res.status(403).json({ error: "This payment belongs to another user" });
    }

    if (transaction.status !== "success") {
      return res.json({ data: { status: transaction.status || "failed" } });
    }

    await activatePayment(reference, transaction);
    return res.json({ data: { status: "success", plan: metadata.plan } });
  } catch (error) {
    console.error("verifySubscriptionPayment error:", error);
    return res.status(500).json({ error: "Could not verify payment" });
  }
};

const activatePayment = async (reference, transaction) => {
  const paymentRef = db.collection(PAYMENTS_COLLECTION).doc(reference);
  const payment = await paymentRef.get();
  if (!payment.exists) {
    throw new Error(`Unknown Paystack payment: ${reference}`);
  }

  const { userId, plan, amount } = payment.data();
  const amountInCents = Number(transaction.amount);
  if (!Number.isFinite(amountInCents) || amountInCents !== amount * 100) {
    throw new Error(`Paystack amount mismatch for payment ${reference}`);
  }

  await db.collection(PAYMENTS_COLLECTION).doc(reference).set(
    {
      status: "complete",
      paystackId: transaction.id,
      paystackReference: reference,
      paidAt: FieldValue.serverTimestamp(),
    },
    { merge: true },
  );

  await db.collection(USERS_COLLECTION).doc(userId).set(
    {
      plan,
      subscriptionStatus: "active",
      paystackAuthorizationCode:
        transaction.authorization?.authorization_code || null,
      paystackCustomerCode: transaction.customer?.customer_code || null,
      updatedAt: FieldValue.serverTimestamp(),
    },
    { merge: true },
  );
};

const handlePaystackWebhook = async (req, res) => {
  res.sendStatus(200);

  try {
    const signature = req.get("x-paystack-signature");
    const secret = getPaystackSecret();
    const expectedSignature = crypto
      .createHmac("sha512", secret)
      .update(req.body)
      .digest("hex");

    if (
      !signature ||
      signature.length !== expectedSignature.length ||
      !crypto.timingSafeEqual(
        Buffer.from(signature),
        Buffer.from(expectedSignature),
      )
    ) {
      console.error("Paystack webhook rejected: bad signature");
      return;
    }

    const event = JSON.parse(req.body.toString("utf8"));
    if (event.event !== "charge.success") {
      return;
    }

    const transaction = event.data;
    await activatePayment(transaction.reference, transaction);
  } catch (error) {
    console.error("handlePaystackWebhook error:", error);
  }
};

export {createSubscriptionPayment, verifySubscriptionPayment,handlePaystackWebhook};