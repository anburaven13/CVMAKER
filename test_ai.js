import 'dotenv/config';
const API_KEY = process.env.VITE_OPENROUTER_API_KEY;
const MODEL = process.env.VITE_OPENROUTER_MODEL || 'meta-llama/llama-3.1-8b-instruct:free';

async function test() {
  console.log("Testing with API Key:", API_KEY ? "Set" : "Missing", "Model:", MODEL);
  const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: MODEL,
      messages: [
        { role: 'user', content: 'Say hello in valid JSON format: {"message": "hello"}' }
      ],
    }),
  });

  if (!res.ok) {
    const err = await res.text();
    console.error("API Error:", res.status, err);
  } else {
    const data = await res.json();
    console.log("Success:", JSON.stringify(data.choices[0].message.content));
  }
}

test();
