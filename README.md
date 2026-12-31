# Xgo Budget Planner — v1000.0

Simple weekly budget planner in AUD. Type your money in and money out, see what's left, and set a savings goal.

## What's new in v100.0 — milestone grouped changelog

### v2.0 — Dated entries and week navigation
- Every entry now has a date (defaults to today). Totals, summary and the entries table follow the period you are viewing.
- Week navigation: previous / next week, "This week" jump, and a period label ("Week of 14 Dec 2026 – 20 Dec 2026", weeks start Monday).
- Old v1 entries are migrated automatically on first load and dated today; nothing is lost.

### v5.0 — Bills due list
- Add recurring bills with a name, amount and due day of the month (1–31).
- The list is sorted by next due date and shows the due date, "Due today / Due tomorrow / Due in N days" or "Overdue by N days" in red.
- Mark a bill paid for the current month (tap again to unmark) and delete bills. Bills survive "Clear all entries".

### v10.0 — Weekly category budgets
- Set a weekly AUD cap per spending category (Bills, Food, Transport, Health, Fun, Other).
- A progress bar per capped category shows spent vs cap and flags "over!" in red when spending passes the cap.
- Caps are saved on your device with everything else.

### v20.0 — Fortnight and all-weeks views, edit and search
- View switcher: Week, Fortnight (14 days) or All weeks.
- Comparison line: how much more or less you spent than the previous week or fortnight.
- Edit any entry (fills the form, "Save changes" / "Cancel edit") instead of delete-and-retype.
- Search entries by description and filter by category.

### v50.0 — Import, backup and print
- Import CSV: bring entries back from an exported file (or a matching spreadsheet export); bad rows are counted and skipped, good rows are added.
- Backup / restore as JSON: download a full backup (entries, bills, caps, goal) and restore it later.
- Print summary: a print button plus a print stylesheet that hides forms, buttons and the demo log, so the printed page is just totals, summary, spend bars and entries.
- Savings goal is now saved on your device (it used to be lost on reload) and shows a progress bar.

### v100.0 — Spend bars, validation and polish
- "Where the money went": a bar per spending category for the period you are viewing, scaled to the biggest category.
- Validation with plain messages: amount must be more than $0, description required (max 80 characters), valid date, bill due day 1–31. Invalid entries are rejected, never half-saved.
- Amounts are rounded to cents; storage-full or unavailable storage shows a message and suggests a JSON backup instead of failing silently.
- Phone layout checked at 375px: totals stack 2 + 1, week navigation wraps, category caps go single-column, the entries table scrolls sideways instead of breaking the page. Desktop keeps the 720px centred layout.
- No features removed, no price change. All features, demo labelling and honest limits unchanged.

## Earlier versions

### v1.1.3 — Peak Performance upgrade
- Faster rendering: totals, summary and entries now computed in a single pass over the entries (was 3 filter/reduce passes plus a sort); DOM refs cached once; one table write per render.
- Storage writes moved out of render() — localStorage is now written synchronously only when entries actually change, so typing a savings goal no longer hits storage on every keystroke.
- Demo log now builds entries with textContent instead of parsing innerHTML.
- Smoother touch: `touch-action: manipulation` on buttons/inputs, below-fold panels use `content-visibility: auto` so off-screen paint is skipped.
- No features removed, no prices changed. All features, demo labelling and honest limits unchanged.

### v1.1.2
- 2027-spec polish: glassy cards with soft shadows and rounded corners, tighter header, tabular numbers on totals, larger touch targets (44px), focus-visible outlines, responsive phone + desktop layout, and a small on-screen demo log ("Demo log · simulated entries only", timestamped, capped at 8, with Clear).
- Privacy note added on screen: entries stay on this device only — nothing is sent anywhere, no account, no tracking.
- No price change. Demo only; not financial advice.

### v1.1.1
- Fix: saving entries no longer throws an error when browser storage is unavailable (e.g. private mode) — the planner keeps working in memory.

### v1.1
- Summary line under the totals: daily average spend and biggest spending category.

## What it does
- Add income and expenses with a category (Pay, Bills, Food, Transport, Health, Fun, Other) and a date
- Live totals for the week / fortnight / all weeks you are viewing: money in, money out, left over (green when positive, red when negative)
- Bills-due list with next due dates, overdue flags and mark-paid
- Weekly category budgets with over-cap warnings, and a "Where the money went" bar view
- Optional savings goal with a progress bar (saved on your device)
- Edit or delete single entries, search and filter, clear all entries
- Download your entries as CSV, import CSV, back up / restore as JSON, print a summary
- Everything is saved in your browser only (localStorage) — nothing is sent anywhere

## What it is NOT
- Not a bank app. It does not connect to any bank, account or payment service, and it never asks for login details.
- Not financial advice. It just adds up the numbers you type in.

## How to use it
Open `index.html` in any modern browser. No install, no server, no internet needed.

## How it differs from existing Xgo products
`easy-shopping-money` is about shopping money; this is a full weekly budget with income, bills and a savings goal.

## Plan
1. Ship as a single-file HTML app (done — `index.html`).
2. Add a weekly / fortnightly view and a bills-due reminder list (done — v2.0 / v5.0 / v20.0).
3. Add a simple printable summary page (done — v50.0).
4. Subscription-only through Xgo Premium (A$20/month, official Stripe checkout) — no one-off sale.

## Status
Status (30 Dec 2026): part of the Xgo catalogue on GitHub (ask-first, permission-only; only moelzy merges). Subscription-only via Xgo Premium A$20/month at the official Stripe checkout in this package — no one-off sale. Local upgrades batch for moelzy's approval before pushing.

## Testing

v1.1.2 re-test, 13 Dec 2026: `node --check` pass; jsdom 10/10 pass — page loads, demo log seeded with 2 entries and labelled "Demo log · simulated entries only", core actions work and are logged, Clear log works.

v1.1.3 re-test, 13 Dec 2026: `node --check` pass; jsdom 10/10 pass — page loads, demo log seeded with 2 entries and labelled "Demo log · simulated entries only", add/delete/goal/summary work and are logged, entries persist to localStorage and restore on reload, Clear log works.

v100.0 test, 13 Dec 2026: `node --check` pass; jsdom 43/43 pass — page loads as v100.0 with demo log seeded and labelled, add/edit/delete/search/filter work, zero-amount and invalid bill-day rejected, category cap flags over-budget, savings goal persists, bills add/mark-paid/persist, CSV import adds 1 and skips 1 bad row, week/fortnight navigation and previous-period comparison work, clear-all works, reload restores bills/caps/goal, v1 entries migrate with today's date, 375px layout rules verified (cards stack 2+1, week nav wraps, table scrolls).

---
© 2026 Joel Garland / Xgo — All rights reserved. Do not copy, redistribute or use commercially without permission.

## Contribute

Want to help add to this project? See [CONTRIBUTING.md](CONTRIBUTING.md). Contributions are welcome via pull request and are licensed to Joel Garland / Xgo — see CONTRIBUTING.md for details.

## New specifications upgrade — v1000.0 (28 Dec 2026)

Upgraded locally to the Xgo new specifications: version label **v1000.0** shown in the app, a left-hand scrolling icon rail (every button scrolls to the top, a section, or the help/limits section), phone-first responsive layout with no horizontal overflow at 390px, dark terminal professional design, and honest demo/starter limits stated in-app and here. This package stays separate and single-purpose.

### How to use

Open `index.html` in a browser (phone or desktop) — no build step.

1. Add money-in and money-out entries with a description, amount, category and date.
2. Move between weeks (or switch to Fortnight/All weeks) to see totals and what is left.
3. Set a savings goal and weekly category caps, and add recurring bills with due days.
4. Search/filter entries, then export CSV or a JSON backup, or print the summary.

### Honest limits

Personal budgeting starter in AUD using figures you type in — demo entries are examples only. It is not financial advice, does not connect to any bank, and totals are only as accurate as your entries.

### Local & privacy

Local only: entries, bills, caps and goal stay in this browser (localStorage). No account, no bank connection and no network calls; backups download to your device.

### Guide & promo

Step-by-step guide picture: `guide.png`. Promo video: `promo.mp4`. Both are referenced for the GitHub package where they exist; they are not added by this local upgrade.

### Tests

Run `node test.js` (Node with jsdom available). All checks must pass with 0 JS errors before this package is called upgraded.

### Permission rules & licence

Ask first / open an issue before coding. Pull requests only, at least one approval, and moelzy merges. Publishing to GitHub/Stripe/PayPal needs moelzy's approval, in batches, with live links sent per section — do not push, delete, merge, or change visibility/licences without that approval.

© Joel Garland / Xgo — All Rights Reserved. Do not copy, redistribute or use commercially without permission.

## 👑 Subscribe — A$20/month (Stripe or PayPal, subscription only)

- **Subscribe with Stripe — A$20/month:** live now — [subscribe safely on Stripe](https://buy.stripe.com/7sY14nbvdgUp8IebJM33W00) (pay only on Stripe checkout).
- **Subscribe with PayPal — A$20/month:** checkout being set up by the owner (not live yet, no payment taken here).
- Subscription only — no one-off purchase. Software package + app included; cancel any time with Stripe (or PayPal once live).
- Pay only on Stripe or PayPal checkout — never by bank transfer, gift card or code. No card details are entered in this app.
- PayPal subscription checkout is still being set up by the owner; the Stripe link above is the live checkout. Owner bank/tax setup stays inside Stripe/PayPal only — never in chat or this repo.

## Add to your phone Home Screen

Open this package's `index.html` in your phone browser, then use **Add to Home Screen** (iPhone Safari: Share button; Android Chrome: browser menu) to keep an Xgo shortcut with the rest of your apps. This is a browser shortcut, not an App Store or Google Play install: it opens the same page, needs the file or hosted page to stay where it is, and does not change the honest demo/starter limits above. It never asks for your password, card details or one-time codes.


## Files (18 top-level entries)

`.editorconfig` · `.gitattributes` · `.github` · `.gitignore` · `404.html` · `BRANCH-PROTECTION.md` · `CHANGELOG.md` · `CODE_OF_CONDUCT.md` · `CODEOWNERS` · `CONTRIBUTING.md` · `index.html` · `LICENSE` · `PLAN.md` · `PRIVACY.md` · `README.md` · `SECURITY.md` · `SUPPORT.md` · `test.js`

The app/demo files are the starting point; the support, privacy, security, licence, changelog and GitHub permission files explain the honest demo/starter limits and how to get help. Ask first / pull request only / only moelzy merges; never send passwords, card details or one-time codes. Where a subscription is shown, pay only through the official Stripe checkout link in this README (PayPal only once the owner confirms it is live).

## Support

See `SUPPORT.md` for how to get help, the honest demo/starter limits, and the permission-only contribution rules (ask first, pull request only, only moelzy merges).

See `PRIVACY.md` for what stays on your device, the external checkout/link rules, and the honest demo/starter limits (ask first, pull request only, only moelzy merges).


## Package picture

Xgo Budget Planner uses the Xgo realistic professional v4 picture (deep navy/gold, adult presentation, no cartoon/kid look), embedded as the hero/guide picture in `index.html`. Image: AI-generated realistic picture — not a photograph. Honest limits: Demo/starter package with honest limits — check the package page for exactly what is included.
