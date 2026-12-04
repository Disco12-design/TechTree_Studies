
import { db } from "../config/firebase.js";
import { FieldValue } from "firebase-admin/firestore";

const getPBQAttempts = (userId) =>
  db.collection("users").doc(userId).collection("pbqAttempts");

// Save PBQ attempt
const savePBQAttempt = async (req, res, next) => {
  try {
    const { pbqId } = req.params;
    const { score, maxPoints } = req.body;

    if (!pbqId || typeof score !== "number" ||
        typeof maxPoints !== "number" || maxPoints <= 0 ||
        score < 0 || score > maxPoints) {
      return res.status(400).json({ error: "Invalid request payload" });
    }

    const percentage = Math.round((score / maxPoints) * 100);
    const attemptRef = getPBQAttempts(req.userId).doc(pbqId);
    const historyRef = attemptRef.collection("history").doc();

    const attempt = await db.runTransaction(async (tx) => {
      const snapshot = await tx.get(attemptRef);
      const existing = snapshot.exists ? snapshot.data() : {};

      const attemptCount = (existing.attemptCount ?? (snapshot.exists ? 1 : 0)) + 1;
      const previousBest = existing.bestPercentage ?? existing.percentage ?? -1;
      const isNewBest = percentage > previousBest;

      const data = {
        pbqId,
        score,
        maxPoints,
        percentage,
        bestScore: isNewBest ? score : existing.bestScore ?? existing.score ?? score,
        bestPercentage: Math.max(percentage, previousBest),
        attemptCount,
        updatedAt: FieldValue.serverTimestamp(),
        ...(!snapshot.exists && { createdAt: FieldValue.serverTimestamp() })
      };

      tx.set(attemptRef, data, { merge: true });

      tx.set(historyRef, {
        attemptNumber: attemptCount,
        score,
        maxPoints,
        percentage,
        createdAt: FieldValue.serverTimestamp()
      });

      return data;
    });

    const { updatedAt, createdAt, ...responseData } = attempt;

    res.json({ data: { id: pbqId, ...responseData } });

  } catch (error) {
    next(error);
  }
};

// Get all PBQ attempts
const getPBQAttemptsList = async (req, res, next) => {
  try {
    const snapshot = await getPBQAttempts(req.userId).get();

    res.json({ data: snapshot.docs.map((doc) => doc.data()) });

  } catch (error) {
    next(error);
  }
};

// Get PBQ history
const getPBQHistory = async (req, res, next) => {
  try {
    const { pbqId } = req.params;

    const snapshot = await getPBQAttempts(req.userId)
      .doc(pbqId)
      .collection("history")
      .orderBy("attemptNumber", "desc")
      .get();

    res.json({ data: snapshot.docs.map((doc) => doc.data()) });

  } catch (error) {
    next(error);
  }
};

export { savePBQAttempt, getPBQAttemptsList, getPBQHistory };
