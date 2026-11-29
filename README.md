# CampusFest 2027 (Chennai) Growth Center: Challenge A, Attendee Growth

Author: Rathlavath Tharun Kumar. Deliverables: `RISA_Growth_Strategy_Rathlavath_Tharun_Kumar.pdf` (3 slides), `growth_center.html` (dashboard + task tracker + AI copilot, published as a claude.ai artifact), this README.

## 1. Choice and rationale
- **Challenge A.** The attendee dataset has spend, funnel stages, registration status history and verified check-ins, so the whole reach → attended funnel and cost per attendee can be computed. The sponsor dataset has no cash-received field (values are "reported, not proof of receipt"), so Challenge B could not model collectible cash from evidence.
- **City: Chennai.** Assumption-based: personal network access (IIT Madras) for ambassadors and club partnerships, and a dense college belt. Student-pool size was **not** sourced; it is treated as non-binding at <1% penetration and flagged "to verify".
- The 2025 data is for a fictional "CampusFest 2025". It is used as a **benchmark**; the plan is for a **2027** edition (event date assumed 10-11 April 2027).

## 2. Data handling (sourced facts)
From `Attendee_Dataset.xlsx`, following its Read-me:
- Deduplicated exact repeats on stable IDs (history 4, check-ins 20, daily marketing 2 rows).
- External people only (3,625 external; excluded 40 internal, 10 staff, 10 test).
- Registration status = latest history version per `registration_id` (confirmed 2,500; cancelled 183; waitlisted 88; interested 29).
- **Actual attendance = distinct external `person_id` with `admitted` + `verified` check-in** (denied 50 and pending/unverified 30 excluded). Result: **2,050** unique attendees = 1,925 registered + 125 unattributed walk-ins. 734 people had more than one admission event, so raw check-in rows overstate attendance.
- Spend = deduplicated `marketing_spend_inr`: ₹2,74,000 (net of credits). Reach, impressions, sessions are anonymous platform counts and not unique people, so they are context only.
- Targets: launch plan (1,800 visitors / 2,800 registrations / ₹2.4L) and revised plan from 15 Mar 2025 (2,200 / 3,200 / 3,600 identified / ₹3.0L). Dashboard uses the revised plan.

2025 by campaign (spend ₹ / attended / ₹ per attendee / confirmed→attended): Ambassadors 42,000 / 390 / 108 / 81%; Paid Social 93,000 / 340 / 274 / 59%; Creators 59,000 / 175 / 337 / 60%; College Partnerships 31,000 / 385 / 81 / 92%; Referrals 19,000 / 275 / 69 / 86%; Organic 14,000 / 195 / 72 / 87%; Community 16,000 / 165 / 97 / 89%.

## 3. Model and calculations (assumptions)
`attendees_i = attendees2025_i × (budget_i / spend2025_i)^e_i × (target_showup_i / showup2025_i)`, summed over campaigns, plus walk-ins.
- Elasticity e (assumed): Ambassadors .75, Paid .6, Creators .6, College .8, Referrals .75, Organic .5, Community .7. Lower for paid channels because of audience saturation. No 2025 data identifies elasticity; this is the biggest uncertainty.
- Stage conversions (identified→registered→confirmed→attended) held at each campaign's 2025 rates to back out registrations and identified people.
- **Base:** budgets C01 60k, C02 80k, C03 45k, C04 60k, C05 38k, C06 18k, C07 22k (₹3.23L); show-up 74% on Paid/Creators, +3 pts elsewhere (cap 92%); walk-ins 150 → **2,828 attendees (+38%)**, ₹114 each.
- **Stretch:** budgets 80/70/40/100/60/25/30k (₹4.05L); show-up 80% Paid/Creators, +5 pts elsewhere (cap 94%); walk-ins 200 → **3,689 (+80%)**, ₹110 each.
- Contribution split (base): College +269, Referrals +197, Show-up fix +166, Ambassadors +134, Organic+Community +67, Paid/Creator trim −55, walk-ins +25 (sum 803 vs +778; the difference is interaction).
- Capacity: **assumed** 3,200 admissions/day; 2025 peak day was 1,905.
- Blended show-up rises from 77% to 85% in base partly from **channel mix shift** toward high-show channels, not only the reminder program.

## 4. Prioritisation framework
ICE = Impact (base incremental attendees) × Confidence (strength of 2025 evidence) ÷ Effort (1-5). Scores: Show-up system 116, College 72, Referral 69, Organic+Community 36, Ambassadors 34. Rejected: scaling paid impressions, flat-fee creators, giveaway registrations, sponsor co-marketing as a growth lever (3 activations in the sponsor file, no causal evidence), second city.

## 5. The product
Open `growth_center.html` (published artifact). Tabs:
1. **Dashboard:** KPIs vs revised targets, funnel, campaign scorecard with cost/attendee, show-up, SCALE/HOLD/FIX verdict (rules shown on the page), bottleneck stage and open/late task counts. Spend, registered, confirmed and attended cells are editable; "Reset to source data" restores the originals.
2. **Plan & Scenarios:** editable budgets, show-up targets, walk-ins and goals; one-click base/stretch presets; live projection.
3. **Campaigns & Tasks:** add, update status, delete tasks with owner, campaign and due date; late tasks feed the scorecard.
4. **AI Copilot:** Claude with three tools that read the live app state (`get_data`, `run_projection`, `propose_task`). It must answer only from tool results, show the arithmetic, separate evidence from assumptions, and refuse questions the data cannot answer (revenue, demographics, per-college data, capacity, causal lift). `propose_task` only queues a proposal; nothing is added until the user presses **Confirm**. Chat history is kept for follow-up questions.
- **Fallback:** if Claude is unavailable in the viewing context, a small rule-based local analyst answers cost, show-up, bottleneck and projection questions from the same data and declines unanswerable ones.
- **Persistence:** browser `localStorage` (per browser). Edits survive reloads; they are not shared between users.

### Demo workflow to test
1. Dashboard: Paid Social shows **FIX** (59% show-up). 2. Copilot: "Why is Paid Social flagged and what should we do?" 3. "What if we move ₹20,000 from Paid Social to College Partnerships?" (follow-up). 4. Accept the proposed task → Confirm → see it in Tasks and in the Paid Social open-task count. 5. Change a value (e.g., Paid Social attended to 450) and re-ask. 6. Ask "What is revenue per attendee?" and confirm it says the data cannot answer.

## 6. Setup and tools
Two builds exist. **Submission build:** the `deploy/` folder (static `index.html` + `api/chat.js` serverless proxy to the Gemini API, key in the `GEMINI_API_KEY` environment variable). Deploy steps are in `deploy/DEPLOY.md`; live URL: _<add Vercel URL>_. `growth_center.html` is an earlier claude.ai-artifact build whose copilot only works inside claude.ai. In both builds the tool functions run in the browser on the live app data, and if the AI service is unreachable a rule-based local analyst answers instead. Tools: Python/pandas for data analysis, reportlab for the PDF, Vercel (free) for hosting, Gemini API (free tier, Google AI Studio key) for the in-app analyst, Claude used to help build this submission.

## 7. Known limitations
- Elasticities, show-up targets, budgets, walk-in growth and capacity are assumptions, not estimates from the data; results are hypotheses to test weekly.
- Single-year, synthetic benchmark; no seasonality, no cohort timing or learning curves.
- Attribution is "recorded acquisition source" (first-touch); multi-touch and incrementality are not identifiable. Walk-ins (125) have no campaign.
- Dashboard state is per-browser, not a shared database. The 2027 plan has no actuals yet, so the scorecard shows 2025 actuals (editable to simulate 2027 data).
- The app's "total budget" in Plan (₹3.23L) excludes the ~₹12k reminder tooling, which is assumed to sit inside the Paid/Creator lines.
- Sponsor dataset reviewed only to rule it out for Challenge B and to avoid claiming sponsor causal lift.
