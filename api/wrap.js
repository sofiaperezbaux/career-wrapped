// Turns someone's notes about their year into Wrapped cards, using an open model through Vercel AI Gateway.
import { generateText } from 'ai';

const MODEL = process.env.WRAPPED_MODEL || 'subquadratic/subq-savant-1.4';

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
    const { text } = await generateText({ model: MODEL, prompt: PROMPT(notes) });
    console.log('model reply:', text.slice(0, 500));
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
