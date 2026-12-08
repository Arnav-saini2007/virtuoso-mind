import express from "express";
import { SERVICES, BASE_DAYS } from "../utils/services.js";
import { saveSubmission } from "../utils/store.js";

const router = express.Router();

router.post("/", async (req, res) => {
  const names = req.body?.services;

  if (!Array.isArray(names) || names.length === 0) {
    return res
      .status(400)
      .json({ success: false, error: "Select at least one service" });
  }
  if (names.length > SERVICES.length) {
    return res.status(400).json({ success: false, error: "Too many services" });
  }
  if (!names.every((n) => typeof n === "string")) {
    return res
      .status(400)
      .json({ success: false, error: "services must be strings" });
  }

  const unique = [...new Set(names)];
  const selected = unique
    .map((name) => SERVICES.find((s) => s.name === name))
    .filter(Boolean);

  if (selected.length !== unique.length) {
    return res
      .status(400)
      .json({ success: false, error: "Unknown service selected" });
  }

  // Price and delivery time are always computed on the server.
  const totalPrice = selected.reduce((sum, s) => sum + s.price, 0);
  const totalDays = selected.reduce((sum, s) => sum + s.days, BASE_DAYS);

  try {
    const record = await saveSubmission("quote", {
      services: selected.map((s) => s.name),
      totalPrice,
      totalDays,
    });

    res.status(201).json({
      success: true,
      data: {
        reference: record.id.slice(0, 8).toUpperCase(),
        services: selected.map((s) => s.name),
        totalPrice,
        totalDays,
      },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: "Something went wrong" });
  }
});

export default router;