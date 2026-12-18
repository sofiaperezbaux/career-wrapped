# Career Wrapped ✦

A Spotify Wrapped-style recap of your work year. Tap-through story cards, big numbers, twinkling stars.

Paste notes about your year and [SubQ Savant](https://docs.subq.ai) turns them into your own cards.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fsofiaperezbaux%2Fcareer-wrapped&env=SUBQ_API_KEY&envDescription=Your%20SubQ%20Savant%20API%20key&envLink=https%3A%2F%2Fconsole.subq.ai)

## Make your own in 3 steps

1. Click **Deploy with Vercel** above.
2. When it asks for `SUBQ_API_KEY`, create a key at [console.subq.ai](https://console.subq.ai) and paste it in.
3. Open your site, go to the last card, paste notes about your year, and hit **Make my Wrapped**.

Prefer to do it by hand? Edit the `STATS` list at the top of the script in `index.html`.

## What's inside

- `index.html` — the whole page: cards, colors, stars.
- `api/wrap.js` — sends your notes to the model and returns cards.
- Want a different model? Set `WRAPPED_MODEL`, or point `WRAPPED_API_URL` at any OpenAI-compatible chat endpoint.

MIT licensed. Made by Sofia Perez Baux.
