
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || ""
});

export async function matchJob(job, resumeText) {
  const prompt = `
You are an AI recruiter.

JOB:
${job.title || ""}
${job.description || ""}

RESUME:
${resumeText || ""}

Return ONLY valid JSON:
{
  "score": number,
  "reason": string
}
`;

  try {
    const res = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }]
    });

    const text = res.choices?.[0]?.message?.content || "{}";
    return JSON.parse(text);
  } catch (e) {
    return { score: 0, reason: "AI error or invalid response" };
  }
}
