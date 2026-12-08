export function decidePlan({ budget, urgency, problem } = {}) {
  const problemText = typeof problem === "string" ? problem : "";

  if (budget === "low") return "Basic Plan";

  if (budget === "high" && urgency === "high") {
    return "Premium Plan";
  }

  if (problemText.length > 100) {
    return "Custom Plan";
  }

  return "Standard Plan";
}