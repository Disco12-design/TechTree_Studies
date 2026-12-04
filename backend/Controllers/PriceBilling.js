import crypto from "crypto";
import { clerkClient } from "@clerk/express";
import { FieldValue } from "firebase-admin/firestore";
import { db } from "../config/firebase.js";

const PAYMENTS_COLLECTION = "payments";
const USERS_COLLECTION = "users";
const PAYSTACK_API = "https://api.paystack.co";
const DEFAULT_CURRENCY = "ZAR";

const PLANS = {
  student: {
    name: "TechTree Student Pro",
    amount: 149,
    envKey: "PAYSTACK_STUDENT_PLAN_CODE",
  },
  premium: {
    name: "TechTree Premium",
    amount: 299,
    envKey: "PAYSTACK_PREMIUM_PLAN_CODE",
  },
};

const planCodeCache = new Map();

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

const getFrontendBaseUrl = () => {
  const url =
    process.env.FRONTEND_URL?.trim().replace(/\/+$/, "") ||
    process.env.FRONTEND_URL_ALT?.trim().replace(/\/+$/, "");
  if (!url) {
    throw new Error("FRONTEND_URL is not configured");
  }
  return url;
};

const toIsoString = (value) => {
  if (!value) return null;
  if (typeof value?.toDate === "function") {
    return value.toDate().toISOString();
  }
  if (value instanceof Date) {
    return value.toISOString();
  }
  return typeof value === "string" ? value : null;
};

const findPlanKeyByCode = (planCode) => {
  if (!planCode) return null;
  for (const [key, config] of Object.entries(PLANS)) {
    if (
      process.env[config.envKey]?.trim() === planCode ||
      planCodeCache.get(key) === planCode
    ) {
      return key;
    }
  }
  return null;
};

const ensurePaystackPlanCode = async (planKey) => {
  const plan = PLANS[planKey];
  if (!plan) {
    throw new Error(`Unknown plan: ${planKey}`);
  }

  const configuredCode = process.env[plan.envKey]?.trim();
  if (configuredCode) {
    planCodeCache.set(planKey, configuredCode);
    return configuredCode;
  }

  if (planCodeCache.has(planKey)) {
    return planCodeCache.get(planKey);
  }

  const amountInCents = plan.amount * 100;
  const listRes = await fetch(
    `${PAYSTACK_API}/plan?interval=monthly&amount=${amountInCents}`,
    { headers: paystackHeaders() },
  );
  const listJson = await listRes.json().catch(() => null);

  if (listRes.ok && listJson?.status && Array.isArray(listJson.data)) {
    const existing = listJson.data.find(
      (item) =>
        item.name === plan.name &&
        Number(item.amount) === amountInCents &&
        item.interval === "monthly" &&
        (!item.currency || item.currency === DEFAULT_CURRENCY) &&
        !item.is_deleted,
    );
    if (existing?.plan_code) {
      planCodeCache.set(planKey, existing.plan_code);
      return existing.plan_code;
    }
  }

  const createRes = await fetch(`${PAYSTACK_API}/plan`, {
    method: "POST",
    headers: paystackHeaders(),
    body: JSON.stringify({
      name: plan.name,
      interval: "monthly",
      amount: amountInCents,
      currency: DEFAULT_CURRENCY,
    }),
  });
  const createJson = await createRes.json().catch(() => null);
  if (!createRes.ok || !createJson?.status || !createJson?.data?.plan_code) {
    throw new Error(
      createJson?.message || `Could not create Paystack plan for ${planKey}`,
    );
  }

  planCodeCache.set(planKey, createJson.data.plan_code);
  return createJson.data.plan_code;
};

const fetchCustomerNumericId = async (customerCode) => {
  if (!customerCode) return null;
  const res = await fetch(
    `${PAYSTACK_API}/customer/${encodeURIComponent(customerCode)}`,
    { headers: paystackHeaders() },
  );
  const json = await res.json().catch(() => null);
  return res.ok && json?.status ? json.data?.id ?? null : null;
};

const syncUserSubscriptionFromPaystack = async (userId, userData) => {
  let customerId = userData?.paystackCustomerId ?? null;
  if (!customerId && userData?.paystackCustomerCode) {
    customerId = await fetchCustomerNumericId(userData.paystackCustomerCode);
  }
  if (!customerId) {
    return null;
  }

  const subRes = await fetch(
    `${PAYSTACK_API}/subscription?customer=${encodeURIComponent(customerId)}`,
    { headers: paystackHeaders() },
  );
  const subJson = await subRes.json().catch(() => null);
  if (!subRes.ok || !subJson?.status || !Array.isArray(subJson.data)) {
    return null;
  }

  const matchingSub =
    subJson.data.find(
      (sub) =>
        sub.status === "active" &&
        (!userData?.paystackPlanCode ||
          sub.plan?.plan_code === userData.paystackPlanCode),
    ) || subJson.data.find((sub) => sub.status === "active");

  if (!matchingSub) {
    return null;
  }

  const update = {
    paystackCustomerId: customerId,
    paystackSubscriptionCode: matchingSub.subscription_code,
    paystackEmailToken: matchingSub.email_token,
    paystackPlanCode:
      matchingSub.plan?.plan_code ?? userData?.paystackPlanCode ?? null,
    nextPaymentDate: matchingSub.next_payment_date || null,
    updatedAt: FieldValue.serverTimestamp(),
  };

  await db.collection(USERS_COLLECTION).doc(userId).set(update, { merge: true });
  return update;
};

const disablePaystackSubscription = async (code, token) => {
  if (!code || !token) return { disabled: false, alreadyInactive: false };

  const res = await fetch(`${PAYSTACK_API}/subscription/disable`, {
    method: "POST",
    headers: paystackHeaders(),
    body: JSON.stringify({ code, token }),
  });
  const json = await res.json().catch(() => null);

  if (res.ok && json?.status) {
    return { disabled: true, alreadyInactive: false };
  }

  const message = String(json?.message || "").toLowerCase();
  if (
    res.status === 404 ||
    message.includes("not found") ||
    message.includes("already") ||
    message.includes("inactive")
  ) {
    return { disabled: false, alreadyInactive: true };
  }

  throw new Error(json?.message || "Could not disable Paystack subscription");
};

const findUserDocByPaystackData = async ({
  subscriptionCode,
  customerCode,
}) => {
  if (subscriptionCode) {
    const bySub = await db
      .collection(USERS_COLLECTION)
      .where("paystackSubscriptionCode", "==", subscriptionCode)
      .limit(1)
      .get();
    if (!bySub.empty) return bySub.docs[0];
  }

  if (customerCode) {
    const byCustomer = await db
      .collection(USERS_COLLECTION)
      .where("paystackCustomerCode", "==", customerCode)
      .limit(1)
      .get();
    if (!byCustomer.empty) return byCustomer.docs[0];
  }

  return null;
};

const createSubscriptionPayment = async (req, res) => {
  try {
    const planKey = req.body?.plan;
    const plan = PLANS[planKey];
    if (!plan) {
      return res.status(400).json({ error: "Invalid plan selected" });
    }

    getPaystackSecret();
    const frontendUrl = getFrontendBaseUrl();

    const userSnap = await db.collection(USERS_COLLECTION).doc(req.userId).get();
    const userData = userSnap.exists ? userSnap.data() : null;
    if (
      userData?.plan === planKey &&
      userData?.subscriptionStatus === "active"
    ) {
      return res
        .status(400)
        .json({ error: `You already have an active ${plan.name} subscription.` });
    }

    const user = await clerkClient.users.getUser(req.userId);
    const email =
      user.primaryEmailAddress?.emailAddress ??
      user.emailAddresses?.[0]?.emailAddress;

    if (!email) {
      return res
        .status(400)
        .json({ error: "The signed-in user has no email address" });
    }

    const planCode = await ensurePaystackPlanCode(planKey);
    const reference = `TT-${crypto.randomUUID()}`;
    const callbackUrl = `${frontendUrl}/pricing-billing?status=success`;

    const response = await fetch(`${PAYSTACK_API}/transaction/initialize`, {
      method: "POST",
      headers: paystackHeaders(),
      body: JSON.stringify({
        email,
        amount: plan.amount * 100,
        currency: DEFAULT_CURRENCY,
        plan: planCode,
        reference,
        callback_url: callbackUrl,
        channels: ["card"],
        metadata: {
          userId: req.userId,
          plan: planKey,
          planName: plan.name,
          planCode,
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
      plan: planKey,
      planName: plan.name,
      planCode,
      amount: plan.amount,
      currency: DEFAULT_CURRENCY,
      status: "pending",
      paystackReference: reference,
      createdAt: FieldValue.serverTimestamp(),
    });

    return res.json({
      data: {
        authorizationUrl: result.data.authorization_url,
        reference,
        plan: planKey,
        planName: plan.name,
        amount: plan.amount,
        currency: DEFAULT_CURRENCY,
      },
    });
  } catch (error) {
    console.error("createSubscriptionPayment error:", error);
    return res.status(500).json({ error: "Could not start subscription checkout" });
  }
};

const verifySubscriptionPayment = async (req, res) => {
  try {
    const reference = String(req.params.reference || "").trim();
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
      return res
        .status(403)
        .json({ error: "This payment belongs to another user" });
    }

    if (transaction.status !== "success") {
      const failedStatus = transaction.status || "failed";
      const paymentRef = db.collection(PAYMENTS_COLLECTION).doc(reference);
      const paymentSnap = await paymentRef.get();
      if (paymentSnap.exists && paymentSnap.data()?.status !== "complete") {
        await paymentRef.set(
          {
            status: failedStatus,
            gatewayResponse: transaction.gateway_response || null,
            updatedAt: FieldValue.serverTimestamp(),
          },
          { merge: true },
        );
      }

      return res.json({
        data: {
          status: failedStatus,
          reference,
          message:
            transaction.gateway_response || "Payment was not completed.",
        },
      });
    }

    const activated = await activatePayment(reference, transaction);

    // Sync the Paystack subscription_code + email_token so local/immediate unsubscribes work
    const updatedUserSnap = await db
      .collection(USERS_COLLECTION)
      .doc(req.userId)
      .get();
    if (updatedUserSnap.exists) {
      await syncUserSubscriptionFromPaystack(
        req.userId,
        updatedUserSnap.data(),
      ).catch((err) =>
        console.warn("Subscription sync after verify failed:", err.message),
      );
    }

    return res.json({
      data: {
        status: "success",
        reference,
        plan: activated.plan,
        planName:
          PLANS[activated.plan]?.name || metadata.planName || activated.plan,
        amount: activated.amount,
        currency: transaction.currency || DEFAULT_CURRENCY,
        paidAt: transaction.paid_at || new Date().toISOString(),
      },
    });
  } catch (error) {
    console.error("verifySubscriptionPayment error:", error);
    return res.status(500).json({ error: "Could not verify payment" });
  }
};

const getBillingStatus = async (req, res) => {
  try {
    const userRef = db.collection(USERS_COLLECTION).doc(req.userId);
    const userSnap = await userRef.get();
    let userData = userSnap.exists ? userSnap.data() : null;

    if (
      userData?.subscriptionStatus === "active" &&
      !userData?.paystackSubscriptionCode &&
      (userData?.paystackCustomerId || userData?.paystackCustomerCode)
    ) {
      const synced = await syncUserSubscriptionFromPaystack(
        req.userId,
        userData,
      ).catch(() => null);
      if (synced) {
        userData = { ...userData, ...synced };
      }
    }

    const activePlan = userData?.plan || "personal";
    const subscriptionStatus =
      userData?.subscriptionStatus ||
      (activePlan !== "personal" ? "active" : "free");

    return res.json({
      data: {
        plan: activePlan,
        planName: PLANS[activePlan]?.name || "Personal (Free)",
        subscriptionStatus,
        nextPaymentDate: toIsoString(userData?.nextPaymentDate),
        hasPaystackSubscription: Boolean(userData?.paystackSubscriptionCode),
      },
    });
  } catch (error) {
    console.error("getBillingStatus error:", error);
    return res.status(500).json({ error: "Could not load billing status" });
  }
};

const unsubscribeSubscription = async (req, res) => {
  try {
    getPaystackSecret();

    const userRef = db.collection(USERS_COLLECTION).doc(req.userId);
    const userSnap = await userRef.get();
    let userData = userSnap.exists ? userSnap.data() : null;

    if (
      !userData ||
      userData.plan === "personal" ||
      userData.subscriptionStatus === "cancelled" ||
      userData.subscriptionStatus === "free"
    ) {
      return res
        .status(400)
        .json({ error: "You do not have an active paid subscription." });
    }

    let subscriptionCode = userData.paystackSubscriptionCode || null;
    let emailToken = userData.paystackEmailToken || null;

    if (!subscriptionCode || !emailToken) {
      const synced = await syncUserSubscriptionFromPaystack(
        req.userId,
        userData,
      );
      if (synced) {
        subscriptionCode = synced.paystackSubscriptionCode;
        emailToken = synced.paystackEmailToken;
      }
    }

    if (subscriptionCode && emailToken) {
      await disablePaystackSubscription(subscriptionCode, emailToken);
    }

    await userRef.set(
      {
        plan: "personal",
        subscriptionStatus: "cancelled",
        paystackSubscriptionCode: null,
        paystackEmailToken: null,
        paystackPlanCode: null,
        nextPaymentDate: null,
        cancelledAt: FieldValue.serverTimestamp(),
        updatedAt: FieldValue.serverTimestamp(),
      },
      { merge: true },
    );

    return res.json({
      data: {
        plan: "personal",
        planName: "Personal (Free)",
        subscriptionStatus: "cancelled",
        nextPaymentDate: null,
        hasPaystackSubscription: false,
      },
    });
  } catch (error) {
    console.error("unsubscribeSubscription error:", error);
    return res
      .status(500)
      .json({ error: error.message || "Could not cancel subscription" });
  }
};

const activatePayment = async (reference, transaction) => {
  const paymentRef = db.collection(PAYMENTS_COLLECTION).doc(reference);
  let oldSubscriptionToDisable = null;

  const outcome = await db.runTransaction(async (tx) => {
    const payment = await tx.get(paymentRef);

    let userId;
    let plan;
    let amount;
    let planCode;
    let existingUserSnap = null;

    if (payment.exists) {
      const paymentData = payment.data();
      userId = paymentData.userId;
      plan = paymentData.plan;
      amount = paymentData.amount;
      planCode =
        paymentData.planCode ||
        transaction.plan_object?.plan_code ||
        transaction.plan ||
        null;

      const amountInCents = Number(transaction.amount);
      if (!Number.isFinite(amountInCents) || amountInCents !== amount * 100) {
        throw new Error(`Paystack amount mismatch for payment ${reference}`);
      }

      existingUserSnap = await tx.get(
        db.collection(USERS_COLLECTION).doc(userId),
      );

      if (paymentData.status !== "complete") {
        tx.set(
          paymentRef,
          {
            status: "complete",
            paystackId: transaction.id,
            paystackReference: reference,
            gatewayResponse: transaction.gateway_response || "Approved",
            paidAt: FieldValue.serverTimestamp(),
            updatedAt: FieldValue.serverTimestamp(),
          },
          { merge: true },
        );
      }
    } else {
      // Recurring renewal charge initiated directly by Paystack
      const customerCode = transaction.customer?.customer_code || null;
      const resolvedPlanCode =
        transaction.plan_object?.plan_code || transaction.plan || null;
      const userDoc = await findUserDocByPaystackData({ customerCode });
      if (!userDoc) {
        throw new Error(`Unknown Paystack payment: ${reference}`);
      }

      userId = userDoc.id;
      existingUserSnap = userDoc;
      plan =
        findPlanKeyByCode(resolvedPlanCode) ||
        userDoc.data()?.plan ||
        "student";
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
        createdAt: FieldValue.serverTimestamp(),
      });
    }

    const existingUser = existingUserSnap?.exists ? existingUserSnap.data() : null;
    if (
      existingUser?.paystackSubscriptionCode &&
      existingUser?.paystackEmailToken &&
      existingUser?.plan &&
      existingUser.plan !== plan
    ) {
      oldSubscriptionToDisable = {
        code: existingUser.paystackSubscriptionCode,
        token: existingUser.paystackEmailToken,
      };
    }

    const userRef = db.collection(USERS_COLLECTION).doc(userId);
    tx.set(
      userRef,
      {
        plan,
        subscriptionStatus: "active",
        paystackAuthorizationCode:
          transaction.authorization?.authorization_code || null,
        paystackCustomerCode: transaction.customer?.customer_code || null,
        paystackCustomerId: transaction.customer?.id || null,
        ...(planCode ? { paystackPlanCode: planCode } : {}),
        ...(oldSubscriptionToDisable
          ? { paystackSubscriptionCode: null, paystackEmailToken: null }
          : {}),
        updatedAt: FieldValue.serverTimestamp(),
      },
      { merge: true },
    );

    return { userId, plan, amount };
  });

  if (oldSubscriptionToDisable) {
    await disablePaystackSubscription(
      oldSubscriptionToDisable.code,
      oldSubscriptionToDisable.token,
    ).catch((err) =>
      console.warn("Could not disable previous Paystack subscription:", err.message),
    );
  }

  return outcome;
};

const handlePaystackWebhook = async (req, res) => {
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
      return res.status(401).json({ error: "Invalid signature" });
    }

    res.sendStatus(200);

    const event = JSON.parse(req.body.toString("utf8"));
    const data = event.data;
    if (!data) {
      return;
    }

    if (event.event === "charge.success" && data.reference) {
      await activatePayment(data.reference, data);
    } else if (event.event === "charge.failed" && data.reference) {
      const paymentRef = db.collection(PAYMENTS_COLLECTION).doc(data.reference);
      const snap = await paymentRef.get();
      if (snap.exists && snap.data()?.status !== "complete") {
        await paymentRef.set(
          {
            status: "failed",
            gatewayResponse: data.gateway_response || "Payment failed",
            updatedAt: FieldValue.serverTimestamp(),
          },
          { merge: true },
        );
      }
    } else if (event.event === "subscription.create") {
      const userDoc = await findUserDocByPaystackData({
        customerCode: data.customer?.customer_code,
      });
      if (userDoc) {
        const planKey = findPlanKeyByCode(data.plan?.plan_code);
        await userDoc.ref.set(
          {
            ...(planKey ? { plan: planKey } : {}),
            subscriptionStatus: "active",
            paystackSubscriptionCode: data.subscription_code || null,
            paystackEmailToken: data.email_token || null,
            paystackPlanCode: data.plan?.plan_code || null,
            paystackCustomerId: data.customer?.id || null,
            nextPaymentDate: data.next_payment_date || null,
            updatedAt: FieldValue.serverTimestamp(),
          },
          { merge: true },
        );
      }
    } else if (
      event.event === "subscription.disable" ||
      event.event === "subscription.not_renew"
    ) {
      const userDoc = await findUserDocByPaystackData({
        subscriptionCode: data.subscription_code,
        customerCode: data.customer?.customer_code,
      });
      if (userDoc) {
        await userDoc.ref.set(
          {
            plan: "personal",
            subscriptionStatus: "cancelled",
            paystackSubscriptionCode: null,
            paystackEmailToken: null,
            paystackPlanCode: null,
            nextPaymentDate: null,
            cancelledAt: FieldValue.serverTimestamp(),
            updatedAt: FieldValue.serverTimestamp(),
          },
          { merge: true },
        );
      }
    } else if (event.event === "invoice.payment_failed") {
      const userDoc = await findUserDocByPaystackData({
        subscriptionCode: data.subscription?.subscription_code,
        customerCode: data.customer?.customer_code,
      });
      if (userDoc) {
        await userDoc.ref.set(
          {
            subscriptionStatus: "past_due",
            updatedAt: FieldValue.serverTimestamp(),
          },
          { merge: true },
        );
      }
    }
  } catch (error) {
    console.error("handlePaystackWebhook error:", error);
    if (!res.headersSent) {
      res.sendStatus(500);
    }
  }
};

export {
  createSubscriptionPayment,
  verifySubscriptionPayment,
  getBillingStatus,
  unsubscribeSubscription,
  handlePaystackWebhook,
};
