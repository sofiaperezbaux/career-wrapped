# Career Wrapped ✦

A Spotify Wrapped-style recap of your work year. Tap-through story cards, big numbers, twinkling stars.

Paste notes about your year and an open model ([SubQ Savant](https://vercel.com/ai-gateway/models/subq-savant-1.4)) turns them into your own cards.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fsofiaperezbaux%2Fcareer-wrapped&env=AI_GATEWAY_API_KEY&envDescription=Free%20key%20from%20Vercel%20AI%20Gateway&envLink=https%3A%2F%2Fvercel.com%2Fai-gateway)

## Make your own in 3 steps

1. Click **Deploy with Vercel** above.
2. When it asks for `AI_GATEWAY_API_KEY`, create a free key at [vercel.com/ai-gateway](https://vercel.com/ai-gateway) and paste it in.
3. Open your site, go to the last card, paste notes about your year, and hit **Make my Wrapped**.

Prefer to do it by hand? Edit the `STATS` list at the top of the script in `index.html`.

## What's inside

- `index.html` — the whole page: cards, colors, stars.
- `api/wrap.js` — sends your notes to the model and returns cards.
- Want a different model? Set `WRAPPED_MODEL` to any AI Gateway model ID.

MIT licensed. Made by Sofia Perez Baux.
