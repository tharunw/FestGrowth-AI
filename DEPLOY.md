# Deploy the Growth Center (Vercel + Gemini)

Files: `index.html` (whole app), `api/chat.js` (server-side proxy that keeps your Gemini key secret), `package.json`.

## 1. Get a free Gemini API key
1. Go to https://aistudio.google.com/apikey and create a key.
2. Keep it private. Never paste it into index.html.

## 2. Deploy (pick one)
**A. GitHub + Vercel (recommended; also gives you a repo link for the submission)**
1. Create a GitHub repo and upload the contents of this folder (index.html, api/chat.js, package.json) at the repo root.
2. At https://vercel.com choose Add New → Project → import the repo. Framework preset: Other. No build command.
3. Before deploying, open Settings → Environment Variables and add `GEMINI_API_KEY` = your key (optional: `GEMINI_MODEL`, default `gemini-2.5-flash`).
4. Deploy. If you added the variable after the first deploy, press Redeploy.

**B. Vercel CLI**
```
npm i -g vercel
cd <this folder>
vercel            # follow prompts
vercel env add GEMINI_API_KEY   # paste key, select Production
vercel --prod
```

## 3. Test (do this before submitting)
1. Open the live URL in an incognito window.
2. Dashboard shows 2,050 attendees (1,925 campaign + 125 walk-ins in the KPI), Paid Social = FIX, College/Referrals/Organic/Community = SCALE.
3. Plan tab: default projection is 2,828; click "Load stretch case" → 3,689.
4. AI Copilot, ask in order:
   - "Which campaign should we scale and why?"
   - "What if we move ₹20,000 from Paid Social to College Partnerships?" (expect about 2,936 attendees vs 2,828 for the default plan, same ₹3.23L budget)
   - "Create a task to pilot reminders for Paid Social" → confirm the proposal appears with a Confirm button → add → check the Tasks tab.
   - Edit Paid Social "attended" on the dashboard to 450, ask "How did Paid Social change?"
   - "What is revenue per attendee?" → must say the data cannot answer.
5. If the chat replies with "AI service unavailable", the app falls back to the local analyst. Check the key, the model name and Vercel function logs.

## Notes
- Free-tier Gemini has rate limits; if several reviewers test at once you may see 429. Retry after a minute.
- App state (edits, tasks, chat) is saved in each visitor's browser localStorage, not shared.
- Put the live URL and the GitHub link in your submission and in README.md.
