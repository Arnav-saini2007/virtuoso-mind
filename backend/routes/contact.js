import express from "express";
import { saveSubmission } from "../utils/store.js";

const router = express.Router();

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(body) {
  if (!body || typeof body !== "object") return "Request body is required";

  const { name, email, message } = body;

  if (typeof name !== "string" || !name.trim() || name.length > 100) {
    return "name is required (max 100 characters)";
  }
  if (
    typeof email !== "string" ||
    email.length > 254 ||
    !EMAIL_RE.test(email.trim())
  ) {
    return "a valid email is required";
  }
  if (typeof message !== "string" || !message.trim() || message.length > 2000) {
    return "message is required (max 2000 characters)";
  }

  return null;
}

router.post("/", async (req, res) => {
  const error = validate(req.body);
  if (error) {
    return res.status(400).json({ success: false, error });
  }

  try {
    await saveSubmission("contact", {
      name: req.body.name.trim(),
      email: req.body.email.trim(),
      message: req.body.message.trim(),
    });

    res.status(201).json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: "Something went wrong" });
  }
});

export default router;