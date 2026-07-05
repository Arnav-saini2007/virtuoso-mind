import express from "express";
import { getAIRecommendation } from "../services/aiService.js";
import { decidePlan } from "../utils/planLogic.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const userData = req.body;

    const aiText = await getAIRecommendation(userData);
    const plan = decidePlan(userData);

    res.json({
      success: true,
      data: {
        recommendation: aiText,
        plan: plan,
        next_step: "Book a consultation"
      }
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Something went wrong" });
  }
});

export default router;