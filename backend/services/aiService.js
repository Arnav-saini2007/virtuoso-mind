import OpenAI from "openai";

export async function getAIRecommendation(userData) {
  const client = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
  });

  const prompt = `
User problem: ${userData.problem}
Budget: ${userData.budget}
Urgency: ${userData.urgency}

Give a clear solution and actionable advice.
`;

  const response = await client.responses.create({
    model: "gpt-4o-mini",
    input: prompt,
  });

  return response.output[0].content[0].text;
}