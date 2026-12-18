// Turns someone's notes about their year into Wrapped cards, using SubQ Savant.
const API = process.env.WRAPPED_API_URL || 'https://api.subq.ai/v1/chat/completions';
const BASE = API.replace(/\/chat\/completions$/, '');
const auth = () => ({ 'Authorization': `Bearer ${process.env.SUBQ_API_KEY}` });

// Use WRAPPED_MODEL if set, otherwise ask the API which models this key can use and pick Savant.
let MODEL = process.env.WRAPPED_MODEL;
async function pickModel() {
  if (MODEL) return MODEL;
  const r = await fetch(`${BASE}/models`, { headers: auth() });
  const ids = ((await r.json()).data || []).map(m => m.id);
  console.log('available models:', ids.join(', '));
  MODEL = ids.filter(id => /savant/i.test(id)).sort().pop() || ids[0];
  return MODEL;
}

async function generateText({ model, prompt }) {
  const r = await fetch(API, {
    method: 'POST',
    headers: { ...auth(), 'Content-Type': 'application/json' },
    body: JSON.stringify({ model, messages: [{ role: 'user', content: prompt }] })
  });
  if (!r.ok) throw new Error(`API ${r.status}: ${(await r.text()).slice(0, 300)}`);
  const d = await r.json();
  return { text: d.choices?.[0]?.message?.content || '' };
}

const PROMPT = notes => `You make a "Wrapped" recap of someone's year, like Spotify Wrapped.
From the notes below, write 6 to 9 cards. Return ONLY a JSON array, no prose, no code fences.
The first card is an opener: {"kind":"hello","kick":"Everyone's making a recap,","big":"so I made one.","note":"<one short line about their year>"}.
Every other card: {"big":"<a number or symbol, max 5 characters>","lab":"<what it counts, under 6 words>","note":"<optional, one short fun line>"}.
Optional "chips": an array of up to 4 short place or item names.
The last card looks ahead: {"kind":"hello","kick":"<next year> loading…","big":"<3 to 5 words>","note":"<one line>"}.
Use only facts in the notes. Never invent numbers. Keep it playful and short.

Notes:
${notes}`;

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Use POST' });
  const notes = String(req.body?.notes || '').slice(0, 8000).trim();
  if (!notes) return res.status(400).json({ error: 'Add some notes about your year' });
  try {
    const { text } = await generateText({ model: await pickModel(), prompt: PROMPT(notes) });
        const json = text.slice(text.indexOf('['), text.lastIndexOf(']') + 1);
    const cards = JSON.parse(json)
      .filter(c => c && c.big)
      .slice(0, 10)
      .map(({ kind, kick, big, lab, note, chips }) => ({ kind, kick, big, lab, note, chips }));
    res.status(200).json({ cards });
  } catch (e) {
    console.error('wrap failed:', e?.message || e);
    res.status(500).json({ error: 'The model did not return cards' });
  }
}
