import express from "express";
import { getAIRecommendation } from "../services/aiService.js";
import { decidePlan } from "../utils/planLogic.js";

const router = express.Router();

const LEVELS = ["low", "medium", "high"];
const MAX_PROBLEM_LENGTH = 1000;

function validate(body) {
  if (!body || typeof body !== "object") {
    return "Request body is required";
  }

  const { problem, budget, urgency } = body;

  if (typeof problem !== "string" || problem.trim().length === 0) {
    return "problem is required and must be a non-empty string";
  }
  if (problem.length > MAX_PROBLEM_LENGTH) {
    return `problem must be at most ${MAX_PROBLEM_LENGTH} characters`;
  }
  if (!LEVELS.includes(budget)) {
    return `budget must be one of: ${LEVELS.join(", ")}`;
  }
  if (!LEVELS.includes(urgency)) {
    return `urgency must be one of: ${LEVELS.join(", ")}`;
  }

  return null;
}

router.post("/", async (req, res) => {
  const error = validate(req.body);
  if (error) {
    return res.status(400).json({ success: false, error });
  }

  try {
    const userData = {
      problem: req.body.problem.trim(),
      budget: req.body.budget,
      urgency: req.body.urgency,
    };

    const aiText = await getAIRecommendation(userData);
    const plan = decidePlan(userData);

    res.json({
      success: true,
      data: {
        recommendation: aiText,
        plan,
        next_step: "Book a consultation",
      },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: "Something went wrong" });
  }
});

export default router;