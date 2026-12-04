import express from "express";
import {
  createSubscriptionPayment,
  verifySubscriptionPayment,
  getBillingStatus,
  unsubscribeSubscription,
} from "../Controllers/PriceBilling.js";
import { requireAuthentication } from "../middleware/requireAuthentication.js";

const billingRouter = express.Router();

billingRouter.get("/status", requireAuthentication, getBillingStatus);
billingRouter.post("/create-payment", requireAuthentication, createSubscriptionPayment);
billingRouter.get("/verify/:reference", requireAuthentication, verifySubscriptionPayment);
billingRouter.post("/unsubscribe", requireAuthentication, unsubscribeSubscription);

export default billingRouter;
