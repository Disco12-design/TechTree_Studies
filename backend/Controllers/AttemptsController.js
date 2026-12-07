
import { db } from "../config/firebase.js";

// Get user attempts
const getUserAttempts = (userId) =>
  db.collection("users").doc(userId).collection("attempts");

// Create attempt
const createAttempt = async (req, res, next) => {
  try {
    const {
      id, code, title, mode, score, total, date,
      correct, incorrect, unanswered, average, reviewQuestions
    } = req.body;

    if (!id || id.length > 128 || id.includes("/") || id.includes("\\")) {
      return res.status(400).json({ error: "Invalid attempt id" });
    }

    if (!code?.trim() || !title?.trim()) {
      return res.status(400).json({ error: "Please provide all required fields" });
    }

    if (!["practice", "real"].includes(mode)) {
      return res.status(400).json({ error: "Invalid mode" });
    }

    if (typeof score !== "number" || typeof total !== "number" ||
        total <= 0 || score < 0 || score > total) {
      return res.status(400).json({ error: "Invalid score or total" });
    }

    if (![correct, incorrect, unanswered].every(
      (n) => Number.isInteger(n) && n >= 0
    )) {
      return res.status(400).json({ error: "Invalid question counts" });
    }

    if (!/^\d{4}-\d{2}-\d{2}$/.test(date || "") ||
        Number.isNaN(Date.parse(date))) {
      return res.status(400).json({ error: "Invalid date" });
    }

    if (average !== undefined &&
        (typeof average !== "number" || average < 0 || average > total)) {
      return res.status(400).json({ error: "Invalid average" });
    }

    if (reviewQuestions !== undefined) {
      if (!Array.isArray(reviewQuestions) ||
          reviewQuestions.length > 500 ||
          reviewQuestions.length !== correct + incorrect + unanswered) {
        return res.status(400).json({ error: "Invalid review questions" });
      }

      const validQuestions = reviewQuestions.every((q) =>
        q && typeof q === "object" &&
        !Array.isArray(q) &&
        Number.isInteger(q.id) &&
        (q.number === undefined || (Number.isInteger(q.number) && q.number > 0)) &&
        typeof q.question === "string" && q.question.trim().length > 0 &&
        q.question.length <= 5000 &&
        Array.isArray(q.userAnswer) &&
        q.userAnswer.length <= 20 &&
        q.userAnswer.every((a) => typeof a === "string" && a.trim() && a.length <= 500) &&
        Array.isArray(q.correctAnswer) &&
        q.correctAnswer.length <= 20 &&
        q.correctAnswer.every((a) => typeof a === "string" && a.trim() && a.length <= 500) &&
        typeof q.isCorrect === "boolean" &&
        (q.explanation === undefined ||
          (typeof q.explanation === "string" && q.explanation.length <= 10000))
      );

      if (!validQuestions) {
        return res.status(400).json({ error: "Invalid review questions" });
      }
    }

    const attempt = {
      id,
      code: code.trim(),
      title: title.trim(),
      mode,
      score,
      total,
      date,
      correct,
      incorrect,
      unanswered,
      ...(average !== undefined && { average }),
      ...(reviewQuestions !== undefined && { reviewQuestions })
    };

    await getUserAttempts(req.userId).doc(id).set(attempt);

    res.status(201).json({ data: attempt });

  } catch (error) {
    next(error);
  }
};

// Get all attempts
const getAttempts = async (req, res, next) => {
  try {
    const snapshot = await getUserAttempts(req.userId)
      .orderBy("date", "desc")
      .get();

    res.json({ data: snapshot.docs.map((doc) => doc.data()) });

  } catch (error) {
    next(error);
  }
};

// Get single attempt
const getAttempt = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!id || id.includes("/") || id.includes("\\")) {
      return res.status(400).json({ error: "Invalid attempt id" });
    }

    const snapshot = await getUserAttempts(req.userId).doc(id).get();

    if (!snapshot.exists) {
      return res.status(404).json({ error: "Attempt not found" });
    }

    res.json({ data: snapshot.data() });

  } catch (error) {
    next(error);
  }
};

// Delete attempt
const deleteAttempt = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!id || id.includes || id.includes("\\")) {
      return res.status(400).json({ error: "Invalid attempt id" });
    }

    const ref = getUserAttempts(req.userId).doc(id);
    const snapshot = await ref.get();

    if (!snapshot.exists) {
      return res.status(404).json({ error: "Attempt not found" });
    }

    await ref.delete();

    res.status(204).end();

  } catch (error) {
    next(error);
  }
};

export { createAttempt, getAttempts, getAttempt, deleteAttempt };
