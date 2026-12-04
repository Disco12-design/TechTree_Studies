
import crypto from "crypto";
import { clerkClient } from "@clerk/express";
import { FieldValue } from "firebase-admin/firestore";
import { db } from "../config/firebase.js";

const PAYSTACK_API = "https://api.paystack.co";
const DEFAULT_CURRENCY = "ZAR";

const PLANS = {
  student: {
    name: "TechTree Student Pro",
    amount: 149,
    envKey: "PAYSTACK_STUDENT_PLAN_CODE"
  },
  premium: {
    name: "TechTree Premium",
    amount: 299,
    envKey: "PAYSTACK_PREMIUM_PLAN_CODE"
  }
};

const planCodeCache = new Map();

// Paystack helpers
const getPaystackSecret = () => {
  const secret = process.env.PAYSTACK_SECRET_KEY?.trim();

  if (!secret || secret.includes("replace")) {
    throw new Error("PAYSTACK_SECRET_KEY is not configured");
  }

  return secret;
};

const getPaystackHeaders = () => ({
  Authorization: `Bearer ${getPaystackSecret()}`,
  "Content-Type": "application/json"
});

const getFrontendUrl = () => {
  const url = (
    process.env.FRONTEND_URL ||
    process.env.FRONTEND_URL_ALT
  )?.trim().replace(/\/+$/, "");

  if (!url) throw new Error("FRONTEND_URL is not configured");

  return url;
};

const getUserRef = (userId) =>
  db.collection("users").doc(userId);

const getPaymentRef = (reference) =>
  db.collection("payments").doc(reference);

const getPlanKey = (code) =>
  Object.entries(PLANS).find(([key, plan]) =>
    process.env[plan.envKey]?.trim() === code ||
    planCodeCache.get(key) === code
  )?.[0] || null;

const toIsoString = (value) => {
  if (typeof value?.toDate === "function") {
    return value.toDate().toISOString();
  }

  if (value instanceof Date) return value.toISOString();

  return typeof value === "string" ? value : null;
};

// Get or create Paystack plan
const getPlanCode = async (planKey) => {
  const plan = PLANS[planKey];

  if (!plan) throw new Error("Invalid subscription plan");

  const configuredCode = process.env[plan.envKey]?.trim();

  if (configuredCode) {
    planCodeCache.set(planKey, configuredCode);
    return configuredCode;
  }

  if (planCodeCache.has(planKey)) {
    return planCodeCache.get(planKey);
  }

  const amount = plan.amount * 100;

  const response = await fetch(
    `${PAYSTACK_API}/plan?interval=monthly&amount=${amount}`,
    { headers: getPaystackHeaders() }
  );

  const result = await response.json().catch(() => null);

  const existing = result?.data?.find((item) =>
    item.name === plan.name &&
    Number(item.amount) === amount &&
    item.interval === "monthly" &&
    (!item.currency || item.currency === DEFAULT_CURRENCY) &&
    !item.is_deleted
  );

  if (response.ok && result?.status && existing?.plan_code) {
    planCodeCache.set(planKey, existing.plan_code);
    return existing.plan_code;
  }

  const createResponse = await fetch(`${PAYSTACK_API}/plan`, {
    method: "POST",
    headers: getPaystackHeaders(),
    body: JSON.stringify({
      name: plan.name,
      interval: "monthly",
      amount,
      currency: DEFAULT_CURRENCY
    })
  });

  const created = await createResponse.json().catch(() => null);

  if (!createResponse.ok || !created?.status || !created?.data?.plan_code) {
    throw new Error(created?.message || "Could not create Paystack plan");
  }

  planCodeCache.set(planKey, created.data.plan_code);

  return created.data.plan_code;
};

// Find Paystack customer
const getCustomerId = async (customerCode) => {
  if (!customerCode) return null;

  const response = await fetch(
    `${PAYSTACK_API}/customer/${encodeURIComponent(customerCode)}`,
    { headers: getPaystackHeaders() }
  );

  const result = await response.json().catch(() => null);

  return response.ok && result?.status ? result.data?.id ?? null : null;
};

// Find user subscription
const syncSubscription = async (userId, userData) => {
  let customerId = userData?.paystackCustomerId;

  if (!customerId && userData?.paystackCustomerCode) {
    customerId = await getCustomerId(userData.paystackCustomerCode);
  }

  if (!customerId) return null;

  const response = await fetch(
    `${PAYSTACK_API}/subscription?customer=${encodeURIComponent(customerId)}`,
    { headers: getPaystackHeaders() }
  );

  const result = await response.json().catch(() => null);

  if (!response.ok || !result?.status || !Array.isArray(result.data)) {
    return null;
  }

  const subscription =
    result.data.find((item) =>
      item.status === "active" &&
      (!userData?.paystackPlanCode ||
        item.plan?.plan_code === userData.paystackPlanCode)
    ) || result.data.find((item) => item.status === "active");

  if (!subscription) return null;

  const data = {
    paystackCustomerId: customerId,
    paystackSubscriptionCode: subscription.subscription_code,
    paystackEmailToken: subscription.email_token,
    paystackPlanCode: subscription.plan?.plan_code || userData?.paystackPlanCode || null,
    nextPaymentDate: subscription.next_payment_date || null,
    updatedAt: FieldValue.serverTimestamp()
  };

  await getUserRef(userId).set(data, { merge: true });

  return data;
};

// Cancel Paystack subscription
const disableSubscription = async (code, token) => {
  if (!code || !token) {
    return { disabled: false, alreadyInactive: false };
  }

  const response = await fetch(`${PAYSTACK_API}/subscription/disable`, {
    method: "POST",
    headers: getPaystackHeaders(),
    body: JSON.stringify({ code, token })
  });

  const result = await response.json().catch(() => null);

  if (response.ok && result?.status) {
    return { disabled: true, alreadyInactive: false };
  }

  const message = String(result?.message || "").toLowerCase();

  if (
    response.status === 404 ||
    message.includes("not found") ||
    message.includes("already") ||
    message.includes("inactive")
  ) {
    return { disabled: false, alreadyInactive: true };
  }

  throw new Error(result?.message || "Could not disable subscription");
};

// Find user by Paystack details
const findUserByPaystack = async ({ subscriptionCode, customerCode }) => {
  if (subscriptionCode) {
    const snapshot = await db.collection("users")
      .where("paystackSubscriptionCode", "==", subscriptionCode)
      .limit(1)
      .get();

    if (!snapshot.empty) return snapshot.docs[0];
  }

  if (customerCode) {
    const snapshot = await db.collection("users")
      .where("paystackCustomerCode", "==", customerCode)
      .limit(1)
      .get();

    if (!snapshot.empty) return snapshot.docs[0];
  }

  return null;
};

// Create subscription payment
const createSubscriptionPayment = async (req, res) => {
  try {
    const planKey = req.body?.plan;
    const plan = PLANS[planKey];

    if (!plan) {
      return res.status(400).json({ error: "Invalid plan selected" });
    }

    getPaystackSecret();

    const userRef = getUserRef(req.userId);
    const userSnap = await userRef.get();
    const userData = userSnap.exists ? userSnap.data() : null;

    if (
      userData?.plan === planKey &&
      userData?.subscriptionStatus === "active"
    ) {
      return res.status(400).json({
        error: `You already have an active ${plan.name} subscription.`
      });
    }

    const user = await clerkClient.users.getUser(req.userId);
    const email =
      user.primaryEmailAddress?.emailAddress ||
      user.emailAddresses?.[0]?.emailAddress;

    if (!email) {
      return res.status(400).json({
        error: "The signed-in user has no email address"
      });
    }

    const planCode = await getPlanCode(planKey);
    const reference = `TT-${crypto.randomUUID()}`;

    const response = await fetch(`${PAYSTACK_API}/transaction/initialize`, {
      method: "POST",
      headers: getPaystackHeaders(),
      body: JSON.stringify({
        email,
        amount: plan.amount * 100,
        currency: DEFAULT_CURRENCY,
        plan: planCode,
        reference,
        callback_url: `${getFrontendUrl()}/pricing-billing?status=success`,
        channels: ["card"],
        metadata: {
          userId: req.userId,
          plan: planKey,
          planName: plan.name,
          planCode
        }
      })
    });

    const result = await response.json();

    if (!response.ok || !result.status) {
      console.error("Paystack initialization failed:", result);

      return res.status(502).json({
        error: result.message || "Could not initialize Paystack payment"
      });
    }

    await getPaymentRef(reference).set({
      userId: req.userId,
      plan: planKey,
      planName: plan.name,
      planCode,
      amount: plan.amount,
      currency: DEFAULT_CURRENCY,
      status: "pending",
      paystackReference: reference,
      createdAt: FieldValue.serverTimestamp()
    });

    res.json({
      data: {
        authorizationUrl: result.data.authorization_url,
        reference,
        plan: planKey,
        planName: plan.name,
        amount: plan.amount,
        currency: DEFAULT_CURRENCY
      }
    });

  } catch (error) {
    console.error("createSubscriptionPayment error:", error);
    res.status(500).json({ error: "Could not start subscription checkout" });
  }
};

// Verify subscription payment
const verifySubscriptionPayment = async (req, res) => {
  try {
    const reference = String(req.params.reference || "").trim();

    if (!reference) {
      return res.status(400).json({ error: "Payment reference is required" });
    }

    const response = await fetch(
      `${PAYSTACK_API}/transaction/verify/${encodeURIComponent(reference)}`,
      { headers: getPaystackHeaders() }
    );

    const result = await response.json();

    if (!response.ok || !result.status) {
      return res.status(502).json({
        error: result.message || "Could not verify Paystack payment"
      });
    }

    const transaction = result.data;
    const metadata = transaction.metadata || {};

    if (metadata.userId !== req.userId) {
      return res.status(403).json({
        error: "This payment belongs to another user"
      });
    }

    if (transaction.status !== "success") {
      const status = transaction.status || "failed";
      const paymentRef = getPaymentRef(reference);
      const paymentSnap = await paymentRef.get();

      if (paymentSnap.exists && paymentSnap.data()?.status !== "complete") {
        await paymentRef.set({
          status,
          gatewayResponse: transaction.gateway_response || null,
          updatedAt: FieldValue.serverTimestamp()
        }, { merge: true });
      }

      return res.json({
        data: {
          status,
          reference,
          message: transaction.gateway_response || "Payment was not completed."
        }
      });
    }

    const activated = await activatePayment(reference, transaction);
    const userSnap = await getUserRef(req.userId).get();

    if (userSnap.exists) {
      await syncSubscription(req.userId, userSnap.data()).catch((error) =>
        console.warn("Subscription sync failed:", error.message)
      );
    }

    res.json({
      data: {
        status: "success",
        reference,
        plan: activated.plan,
        planName: PLANS[activated.plan]?.name || metadata.planName || activated.plan,
        amount: activated.amount,
        currency: transaction.currency || DEFAULT_CURRENCY,
        paidAt: transaction.paid_at || new Date().toISOString()
      }
    });

  } catch (error) {
    console.error("verifySubscriptionPayment error:", error);
    res.status(500).json({ error: "Could not verify payment" });
  }
};

// Get billing status
const getBillingStatus = async (req, res) => {
  try {
    const userSnap = await getUserRef(req.userId).get();
    let userData = userSnap.exists ? userSnap.data() : null;

    if (
      userData?.subscriptionStatus === "active" &&
      !userData?.paystackSubscriptionCode &&
      (userData?.paystackCustomerId || userData?.paystackCustomerCode)
    ) {
      const synced = await syncSubscription(req.userId, userData).catch(() => null);

      if (synced) userData = { ...userData, ...synced };
    }

    const plan = userData?.plan || "personal";
    const status = userData?.subscriptionStatus ||
      (plan !== "personal" ? "active" : "free");

    res.json({
      data: {
        plan,
        planName: PLANS[plan]?.name || "Personal (Free)",
        subscriptionStatus: status,
        nextPaymentDate: toIsoString(userData?.nextPaymentDate),
        hasPaystackSubscription: Boolean(userData?.paystackSubscriptionCode)
      }
    });

  } catch (error) {
    console.error("getBillingStatus error:", error);
    res.status(500).json({ error: "Could not load billing status" });
  }
};

// Unsubscribe
const unsubscribeSubscription = async (req, res) => {
  try {
    const userRef = getUserRef(req.userId);
    const userSnap = await userRef.get();
    let userData = userSnap.exists ? userSnap.data() : null;

    if (
      !userData ||
      userData.plan === "personal" ||
      userData.subscriptionStatus === "cancelled" ||
      userData.subscriptionStatus === "free"
    ) {
      return res.status(400).json({
        error: "You do not have an active paid subscription."
      });
    }

    let code = userData.paystackSubscriptionCode;
    let token = userData.paystackEmailToken;

    if (!code || !token) {
      const synced = await syncSubscription(req.userId, userData);

      if (synced) {
        code = synced.paystackSubscriptionCode;
        token = synced.paystackEmailToken;
      }
    }

    if (code && token) {
      await disableSubscription(code, token);
    }

    await userRef.set({
      plan: "personal",
      subscriptionStatus: "cancelled",
      paystackSubscriptionCode: null,
      paystackEmailToken: null,
      paystackPlanCode: null,
      nextPaymentDate: null,
      cancelledAt: FieldValue.serverTimestamp(),
      updatedAt: FieldValue.serverTimestamp()
    }, { merge: true });

    res.json({
      data: {
        plan: "personal",
        planName: "Personal (Free)",
        subscriptionStatus: "cancelled",
        nextPaymentDate: null,
        hasPaystackSubscription: false
      }
    });

  } catch (error) {
    console.error("unsubscribeSubscription error:", error);
    res.status(500).json({
      error: error.message || "Could not cancel subscription"
    });
  }
};

// Activate payment
const activatePayment = async (reference, transaction) => {
  const paymentRef = getPaymentRef(reference);
  let oldSubscription = null;

  const result = await db.runTransaction(async (tx) => {
    const paymentSnap = await tx.get(paymentRef);

    let userId;
    let plan;
    let amount;
    let planCode;
    let userSnap;

    if (paymentSnap.exists) {
      const payment = paymentSnap.data();

      userId = payment.userId;
      plan = payment.plan;
      amount = payment.amount;
      planCode = payment.planCode ||
        transaction.plan_object?.plan_code ||
        transaction.plan || null;

      if (Number(transaction.amount) !== amount * 100) {
        throw new Error(`Paystack amount mismatch: ${reference}`);
      }

      userSnap = await tx.get(getUserRef(userId));

      if (payment.status !== "complete") {
        tx.set(paymentRef, {
          status: "complete",
          paystackId: transaction.id,
          paystackReference: reference,
          gatewayResponse: transaction.gateway_response || "Approved",
          paidAt: FieldValue.serverTimestamp(),
          updatedAt: FieldValue.serverTimestamp()
        }, { merge: true });
      }

    } else {
      // Paystack recurring renewal
      const customerCode = transaction.customer?.customer_code;
      const resolvedPlanCode =
        transaction.plan_object?.plan_code || transaction.plan || null;

      const userDoc = await findUserByPaystack({ customerCode });

      if (!userDoc) {
        throw new Error(`Unknown Paystack payment: ${reference}`);
      }

      userId = userDoc.id;
      userSnap = userDoc;
      plan = getPlanKey(resolvedPlanCode) || userDoc.data()?.plan || "student";
      amount = Number(transaction.amount) / 100;
      planCode = resolvedPlanCode;

      tx.set(paymentRef, {
        userId,
        plan,
        planName: PLANS[plan]?.name || plan,
        planCode,
        amount,
        currency: transaction.currency || DEFAULT_CURRENCY,
        status: "complete",
        paystackId: transaction.id,
        paystackReference: reference,
        gatewayResponse: transaction.gateway_response || "Approved",
        isRenewal: true,
        paidAt: FieldValue.serverTimestamp(),
        createdAt: FieldValue.serverTimestamp()
      });
    }

    const existingUser = userSnap?.exists ? userSnap.data() : null;

    if (
      existingUser?.paystackSubscriptionCode &&
      existingUser?.paystackEmailToken &&
      existingUser?.plan &&
      existingUser.plan !== plan
    ) {
      oldSubscription = {
        code: existingUser.paystackSubscriptionCode,
        token: existingUser.paystackEmailToken
      };
    }

    tx.set(getUserRef(userId), {
      plan,
      subscriptionStatus: "active",
      paystackAuthorizationCode:
        transaction.authorization?.authorization_code || null,
      paystackCustomerCode: transaction.customer?.customer_code || null,
      paystackCustomerId: transaction.customer?.id || null,
      ...(planCode && { paystackPlanCode: planCode }),
      ...(oldSubscription && {
        paystackSubscriptionCode: null,
        paystackEmailToken: null
      }),
      updatedAt: FieldValue.serverTimestamp()
    }, { merge: true });

    return { userId, plan, amount };
  });

  if (oldSubscription) {
    await disableSubscription(
      oldSubscription.code,
      oldSubscription.token
    ).catch((error) =>
      console.warn("Could not disable previous subscription:", error.message)
    );
  }

  return result;
};

// Paystack webhook
const handlePaystackWebhook = async (req, res) => {
  try {
    const signature = req.get("x-paystack-signature");
    const expectedSignature = crypto
      .createHmac("sha512", getPaystackSecret())
      .update(req.body)
      .digest("hex");

    if (
      !signature ||
      signature.length !== expectedSignature.length ||
      !crypto.timingSafeEqual(
        Buffer.from(signature),
        Buffer.from(expectedSignature)
      )
    ) {
      return res.status(401).json({ error: "Invalid signature" });
    }

    res.sendStatus(200);

    const event = JSON.parse(req.body.toString("utf8"));
    const data = event.data;

    if (!data) return;

    if (event.event === "charge.success" && data.reference) {
      await activatePayment(data.reference, data);
    }

    else if (event.event === "charge.failed" && data.reference) {
      const paymentRef = getPaymentRef(data.reference);
      const snapshot = await paymentRef.get();

      if (snapshot.exists && snapshot.data()?.status !== "complete") {
        await paymentRef.set({
          status: "failed",
          gatewayResponse: data.gateway_response || "Payment failed",
          updatedAt: FieldValue.serverTimestamp()
        }, { merge: true });
      }
    }

    else if (event.event === "subscription.create") {
      const userDoc = await findUserByPaystack({
        customerCode: data.customer?.customer_code
      });

      if (userDoc) {
        const plan = getPlanKey(data.plan?.plan_code);

        await userDoc.ref.set({
          ...(plan && { plan }),
          subscriptionStatus: "active",
          paystackSubscriptionCode: data.subscription_code || null,
          paystackEmailToken: data.email_token || null,
          paystackPlanCode: data.plan?.plan_code || null,
          paystackCustomerId: data.customer?.id || null,
          nextPaymentDate: data.next_payment_date || null,
          updatedAt: FieldValue.serverTimestamp()
        }, { merge: true });
      }
    }

    else if (
      event.event === "subscription.disable" ||
      event.event === "subscription.not_renew"
    ) {
      const userDoc = await findUserByPaystack({
        subscriptionCode: data.subscription_code,
        customerCode: data.customer?.customer_code
      });

      if (userDoc) {
        await userDoc.ref.set({
          plan: "personal",
          subscriptionStatus: "cancelled",
          paystackSubscriptionCode: null,
          paystackEmailToken: null,
          paystackPlanCode: null,
          nextPaymentDate: null,
          cancelledAt: FieldValue.serverTimestamp(),
          updatedAt: FieldValue.serverTimestamp()
        }, { merge: true });
      }
    }

    else if (event.event === "invoice.payment_failed") {
      const userDoc = await findUserByPaystack({
        subscriptionCode: data.subscription?.subscription_code,
        customerCode: data.customer?.customer_code
      });

      if (userDoc) {
        await userDoc.ref.set({
          subscriptionStatus: "past_due",
          updatedAt: FieldValue.serverTimestamp()
        }, { merge: true });
      }
    }

  } catch (error) {
    console.error("handlePaystackWebhook error:", error);

    if (!res.headersSent) {
      res.sendStatus(500);
    }
  }
};

export {createSubscriptionPayment, verifySubscriptionPayment,getBillingStatus,unsubscribeSubscription,  handlePaystackWebhook};
