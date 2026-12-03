import express from "express";
import {
  createSubscriptionPayment,
  verifySubscriptionPayment,
} from "../Controllers/PriceBilling.js";
import { requireAuthentication } from "../middleware/requireAuthentication.js";

const billingRouter = express.Router();

billingRouter.post("/create-payment", requireAuthentication, createSubscriptionPayment);
billingRouter.get("/verify/:reference", requireAuthentication, verifySubscriptionPayment);

export default billingRouter;
