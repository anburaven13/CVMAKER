export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  // Use process.env on the server side instead of import.meta.env
  const API_KEY = process.env.VITE_GROQ_API_KEY || process.env.GROQ_API_KEY;
  const MODEL = process.env.VITE_GROQ_MODEL || 'llama-3.3-70b-versatile';

  if (!API_KEY) {
    return res.status(500).json({ error: 'Server configuration error: API key missing' });
  }

  try {
    const groqRes = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: MODEL,
        messages: req.body.messages,
        ...(req.body.jsonMode ? { response_format: { type: 'json_object' } } : {}),
      }),
    });

    if (!groqRes.ok) {
      const err = await groqRes.text();
      return res.status(groqRes.status).json({ error: err });
    }

    const data = await groqRes.json();
    return res.status(200).json(data);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
}
