import fetch from 'node-fetch';
import 'dotenv/config';
const API_KEY = process.env.VITE_GROQ_API_KEY;
const MODEL = process.env.VITE_GROQ_MODEL || 'llama-3.3-70b-versatile';

async function chatCompletion(systemPrompt, userPrompt, jsonMode = false) {
  console.log('Using Key:', API_KEY ? API_KEY.slice(0, 5) + '...' : 'NONE');
  const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: MODEL,
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt },
      ],
      ...(jsonMode ? { response_format: { type: 'json_object' } } : {}),
    }),
  });

  if (!res.ok) {
    const err = await res.text();
    throw new Error(err || 'AI request failed');
  }

  const data = await res.json();
  return data.choices?.[0]?.message?.content || '';
}

async function test() {
  try {
    const raw = await chatCompletion('Return { "status": "ok" } in JSON.', 'Hello', true);
    console.log("Raw:", raw);
  } catch(e) {
    console.error("Error:", e);
  }
}
test();
