// Vercel serverless function: proxies chat turns to Gemini so the API key stays server-side.
module.exports = async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST only' });
  const key = process.env.GEMINI_API_KEY;
  if (!key) return res.status(500).json({ error: 'GEMINI_API_KEY not set' });
  const model = process.env.GEMINI_MODEL || 'gemini-2.5-flash';
  try {
    const { system, contents, tools } = req.body || {};
    if (!Array.isArray(contents) || JSON.stringify(contents).length > 200000) return res.status(400).json({ error: 'bad request' });
    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: String(system || '') }] },
        contents, tools,
        generationConfig: { temperature: 0.2 }
      })
    });
    const data = await r.json();
    return res.status(r.status).json(data);
  } catch (e) {
    return res.status(502).json({ error: String(e) });
  }
};
