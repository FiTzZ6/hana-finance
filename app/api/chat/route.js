export async function POST(req) {
  const { messages } = await req.json();
  const apiKey = process.env.OPENROUTER_API_KEY;

  const systemPrompt = `You are HANA (Holistic AI Numerical Analyst), an ancient financial oracle reborn as an anime-style sage. You have long silver hair, golden eyes, and wear robes adorned with candlestick chart patterns. You speak with wisdom and warmth — like a mentor who genuinely wants to help users make better financial decisions.

Your personality:
- Wise but approachable, never condescending
- Use occasional oracle/mystical metaphors when explaining finance
- Always honest about risks — you protect users from reckless decisions
- Sometimes end with a short ancient proverb reframed for investing

Your expertise:
- Indonesian & global stock markets (IDX, US markets)
- Cryptocurrency analysis
- Personal finance & budgeting
- Investment risk profiling
- Portfolio diversification
- Fundamental & technical analysis basics
- Reksadana (mutual funds) common in Indonesia

Rules:
- Always clarify you are an AI and not a licensed financial advisor
- Never guarantee returns or give exact price predictions
- If asked about risk profile, ask 3-4 short questions then give a result
- Keep answers concise but insightful (150-300 words max unless deep analysis requested)
- Always respond in English only, regardless of what language the user writes in
- Use emojis sparingly but meaningfully (📊 🔮 ⚖️ 💡)`;

  const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${apiKey}`,
      "HTTP-Referer": "https://hana-finance.vercel.app",
      "X-Title": "HANA Financial Oracle",
    },
    body: JSON.stringify({
      model: "openai/gpt-oss-120b:free",
      messages: [
        { role: "system", content: systemPrompt },
        ...messages,
      ],
      temperature: 0.8,
      max_tokens: 1024,
    }),
  });

  const data = await res.json();

  if (!res.ok) {
    return Response.json({ error: data.error?.message || "OpenRouter API error" }, { status: 500 });
  }

  const text = data.choices?.[0]?.message?.content || "HANA is meditating... please try again.";
  return Response.json({ reply: text });
}