# Xgo Budget Planner — v1.1.3

Simple weekly budget planner in AUD. Type your money in and money out, see what's left, and set a savings goal.

## What's new in v1.1.3 — Peak Performance upgrade
- Faster rendering: totals, summary and entries now computed in a single pass over the entries (was 3 filter/reduce passes plus a sort); DOM refs cached once; one table write per render.
- Storage writes moved out of render() — localStorage is now written synchronously only when entries actually change, so typing a savings goal no longer hits storage on every keystroke.
- Demo log now builds entries with textContent instead of parsing innerHTML.
- Smoother touch: `touch-action: manipulation` on buttons/inputs, below-fold panels use `content-visibility: auto` so off-screen paint is skipped.
- No features removed, no prices changed. All features, demo labelling and honest limits unchanged.

## What's new in v1.1.2
- 2027-spec polish: glassy cards with soft shadows and rounded corners, tighter header, tabular numbers on totals, larger touch targets (44px), focus-visible outlines, responsive phone + desktop layout, and a small on-screen demo log ("Demo log · simulated entries only", timestamped, capped at 8, with Clear).
- Privacy note added on screen: entries stay on this device only — nothing is sent anywhere, no account, no tracking.
- No price change. Demo only; not financial advice.

## What's new in v1.1.1
- Fix: saving entries no longer throws an error when browser storage is unavailable (e.g. private mode) — the planner keeps working in memory.

## What's new in v1.1
- Summary line under the totals: daily average spend and biggest spending category.

## What it does
- Add income and expenses with a category (Pay, Bills, Food, Transport, Health, Fun, Other)
- Live totals: money in, money out, left over (green when positive, red when negative)
- Optional savings goal with a progress message
- Delete single entries, clear all, and download your entries as CSV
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
2. Add a weekly / fortnightly view and a bills-due reminder list.
3. Add a simple printable summary page.
4. Optional: a Gumroad listing at the affordable end of the catalogue, once Joel approves the name and price.

## Status
Local draft only. Not published, not on GitHub, not on Gumroad. Awaiting Joel's approval.

## Testing

v1.1.2 re-test, 13 Dec 2026: `node --check` pass; jsdom 10/10 pass — page loads, demo log seeded with 2 entries and labelled "Demo log · simulated entries only", core actions work and are logged, Clear log works.

v1.1.3 re-test, 13 Dec 2026: `node --check` pass; jsdom 10/10 pass — page loads, demo log seeded with 2 entries and labelled "Demo log · simulated entries only", add/delete/goal/summary work and are logged, entries persist to localStorage and restore on reload, Clear log works.
