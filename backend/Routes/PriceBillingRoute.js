import express from "express";
import {
  createSubscriptionPayment,
  handleNotify,
} from "../Controllers/PriceBilling.js";
import { requireAuthentication } from "../middleware/requireAuthentication.js";

const billingRouter = express.Router();

// PayFast posts form data and has no login, so this route is public
billingRouter.post("/notify", express.urlencoded({ extended: false }), handleNotify);
billingRouter.post("/create-payment", requireAuthentication, createSubscriptionPayment);

export default billingRouter;
