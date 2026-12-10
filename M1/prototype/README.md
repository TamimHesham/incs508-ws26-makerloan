# MakerLoan — Iteration 2

Run `python scripts/build.py`, then `node scripts/serve-local.mjs` (Node.js 24+ recommended per SRS). Open http://127.0.0.1:4174. Alternatively open dist/index.html for the browser-only demo. `python scripts/build.py` also creates the hosted Worker entrypoint at `dist/server/index.js`.

## My Borrowings (R16–R20)
Switch to Lea to see sample reservations, active loans and borrowing history. Cancel a reservation, request an extension, or select Reserve again from a returned loan. Extensions are automatic and cannot exceed seven days from checkout. Rejected requests retain the current due date. Original due dates remain preserved. Same-day uncollected reservations are treated as upcoming; expired or earlier-day reservations cannot be cancelled. Manager reporting and its demo account are removed; asset IDs remain.

## Tests
With a fresh local demo server running, run `python tests/test_api.py`. This resets demo data. Browser walkthrough: `python tests/test_browser.py` (requires Playwright and Chromium; adjust executable path if necessary). The API suite passed on Node 22.16 with experimental SQLite; browser navigation was blocked by the execution environment. Node 24 and hosted D1 deployment have not been verified. Demo accounts simulate roles, not production university authentication.
