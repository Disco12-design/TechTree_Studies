import express from "express";
import {
  getPBQAttemptsList,
  savePBQAttempt,
  getPBQHistory,
} from "../Controllers/PBQController.js";
import { requireAuthentication } from "../middleware/requireAuthentication.js";

const pbqRouter = express.Router();

pbqRouter.use(requireAuthentication);
pbqRouter.get("/attempts", getPBQAttemptsList);
pbqRouter.post("/:pbqId/attempt", savePBQAttempt);
pbqRouter.get("/:pbqId/history", getPBQHistory);

export default pbqRouter;