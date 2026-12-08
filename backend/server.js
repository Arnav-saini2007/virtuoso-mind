import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import rateLimit from "express-rate-limit";
import recommendRoute from "./routes/recommend.js";
import contactRoute from "./routes/contact.js";
import quoteRoute from "./routes/quote.js";

dotenv.config();

const app = express();

// Needed on Render/Railway so rate limiting sees the real client IP.
app.set("trust proxy", 1);

const allowedOrigins = (process.env.CORS_ORIGINS || "http://localhost:3000")
  .split(",")
  .map((o) => o.trim())
  .filter(Boolean);

app.use(cors({ origin: allowedOrigins }));
app.use(express.json({ limit: "10kb" }));

const limiterOptions = {
  windowMs: 15 * 60 * 1000,
  standardHeaders: "draft-7",
  legacyHeaders: false,
};

const apiLimiter = rateLimit({
  ...limiterOptions,
  limit: 100,
  message: { success: false, error: "Too many requests. Try again later." },
});

// The AI route costs money, so it gets a much stricter limit.
const aiLimiter = rateLimit({
  ...limiterOptions,
  limit: 10,
  message: {
    success: false,
    error: "AI request limit reached. Please try again in a few minutes.",
  },
});

app.use("/api", apiLimiter);
app.use("/api/recommend", aiLimiter, recommendRoute);
app.use("/api/contact", contactRoute);
app.use("/api/quote", quoteRoute);

app.get("/", (req, res) => {
  res.send("API is running...");
});

app.use((req, res) => {
  res.status(404).json({ success: false, error: "Not found" });
});

// Bad JSON / oversized body / anything unexpected
app.use((err, req, res, next) => {
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ success: false, error: "Invalid JSON" });
  }
  if (err.type === "entity.too.large") {
    return res.status(413).json({ success: false, error: "Request too large" });
  }
  console.error(err);
  res.status(500).json({ success: false, error: "Something went wrong" });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`✅ Backend running on port ${PORT}`);
});