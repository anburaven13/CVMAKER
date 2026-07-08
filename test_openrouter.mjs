import fetch from 'node-fetch';
import 'dotenv/config';
const API_KEY = process.env.VITE_OPENROUTER_API_KEY;
const MODEL = 'google/gemini-2.0-flash-lite-preview-02-05:free';

async function chatCompletion(systemPrompt, userPrompt, jsonMode = false) {
  const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${API_KEY}`,
      'Content-Type': 'application/json',
      'HTTP-Referer': 'http://localhost:5173',
      'X-Title': 'FutureCV AI',
    },
    body: JSON.stringify({
      model: MODEL,
      messages: [
        { role: 'system', content: jsonMode ? systemPrompt + '\n\nIMPORTANT: You must return ONLY raw valid JSON. Do not use markdown blocks like ```json or add any conversational text.' : systemPrompt },
        { role: 'user', content: userPrompt },
      ],
    }),
  });

  if (!res.ok) {
    const err = await res.text();
    throw new Error(err || 'AI request failed');
  }

  const data = await res.json();
  let content = data.choices?.[0]?.message?.content || '';
  if (jsonMode) {
    content = content.replace(/^```json\n?/g, '').replace(/```$/gm, '').trim();
  }
  return content;
}

async function analyzeCareer() {
  const system = `Analyze career fit and return JSON: { "skillGaps": [], "suggestions": [], "score": 78, "timeline": [{"year": "2026", "milestone": "milestone"}] }`;
  const user = JSON.stringify({ personal: { fullName: "Test" } });
  const raw = await chatCompletion(system, user, true);
  console.log("Raw:", raw);
  try {
    console.log("Parsed:", JSON.parse(raw));
  } catch(e) {
    console.log("Parse error:", e.message);
  }
}

analyzeCareer().catch(console.error);
