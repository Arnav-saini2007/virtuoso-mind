export function decidePlan({ budget, urgency, problem }) {
  if (budget === "low") return "Basic Plan";

  if (budget === "high" && urgency === "high") {
    return "Premium Plan";
  }

  if (problem.length > 100) {
    return "Custom Plan";
  }

  return "Standard Plan";
}