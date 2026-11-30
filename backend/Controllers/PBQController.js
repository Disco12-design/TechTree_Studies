import { db } from "../config/firebase.js";
import { FieldValue } from "firebase-admin/firestore";

const getPBQAttemptsRef = (userId) =>
  db.collection("users").doc(userId).collection("pbqAttempts");

const savePBQAttempt = async (req, res, next) => {
  try {
    const { pbqId } = req.params;
    const { score, maxPoints } = req.body ?? {};

    const isValid =
      typeof pbqId === "string" &&
      Number.isFinite(score) &&
      Number.isFinite(maxPoints) &&
      maxPoints > 0 &&
      score >= 0 &&
      score <= maxPoints;

    if (!isValid) {
      return res.status(400).json({ error: "Invalid request payload" });
    }

    const percentage = Math.round((score / maxPoints) * 100);
    const attemptRef = getPBQAttemptsRef(req.userId).doc(pbqId);
    const historyRef = attemptRef.collection("history").doc();

    const data = await db.runTransaction(async (tx) => {
      const snap = await tx.get(attemptRef);
      const existing = snap.exists ? snap.data() : null;

      // Docs saved before this change have no attemptCount, so treat them as 1 attempt
      const attemptCount = (existing?.attemptCount ?? (existing ? 1 : 0)) + 1;

      const previousBest = existing?.bestPercentage ?? existing?.percentage ?? -1;
      const isNewBest = percentage > previousBest;

      const attempt = {
        pbqId,
        // latest attempt
        score,
        maxPoints,
        percentage,
        // best attempt
        bestScore: isNewBest ? score : existing?.bestScore ?? existing?.score ?? score,
        bestPercentage: isNewBest ? percentage : previousBest,
        attemptCount,
        updatedAt: FieldValue.serverTimestamp(),
        ...(existing ? {} : { createdAt: FieldValue.serverTimestamp() }),
      };

      tx.set(attemptRef, attempt, { merge: true });
      tx.set(historyRef, {
        attemptNumber: attemptCount,
        score,
        maxPoints,
        percentage,
        createdAt: FieldValue.serverTimestamp(),
      });

      return attempt;
    });

    // Don't send Firestore timestamp sentinels back in the JSON response
    const { updatedAt, createdAt, ...responseData } = data;
    return res.json({ data: { id: pbqId, ...responseData } });
  } catch (error) {
    next(error);
  }
};

const getPBQAttempts = async (req, res, next) => {
  try {
    const snapshot = await getPBQAttemptsRef(req.userId).get();
    return res.json({ data: snapshot.docs.map((doc) => doc.data()) });
  } catch (error) {
    next(error);
  }
};

// Optional: fetch the full history for one PBQ
const getPBQHistory = async (req, res, next) => {
  try {
    const { pbqId } = req.params;
    const snapshot = await getPBQAttemptsRef(req.userId)
      .doc(pbqId)
      .collection("history")
      .orderBy("attemptNumber", "desc")
      .get();
    return res.json({ data: snapshot.docs.map((doc) => doc.data()) });
  } catch (error) {
    next(error);
  }
};

export { savePBQAttempt, getPBQAttempts, getPBQHistory };