# AI use

This log records AI assistance with the MakerLoan prototype and its submission documentation. The dated log records development and verification. The tables below link AI-assisted output and team contributions to the merged PRs.

| Date | Tool | Team member | Purpose and output | Verification and modifications |
| --- | --- | --- | --- | --- |
| 24 November 2026 | OpenAI Codex and ImageGen | Tamim Hesham (prototype development and integration) | Used the supplied case and selected-feature documents to implement MakerLoan's prototype, generate sample equipment images, and create a walkthrough for R01–R15. | Checked reservation conflicts, overdue blocks, safety clearance, loan limits, damaged returns, and report filtering. |
| 24 November 2026 | OpenAI Codex | Tamim Hesham (prototype development and integration) | Moved lending rules and role checks to a server endpoint, added a D1 schema and persistence, and prepared a local SQLite runner for grading. | Tested role restrictions, visitor isolation, concurrent booking, and persistence after a server restart from a fresh source download. |
| 24 November 2026 | OpenAI Codex | Tamim Hesham (prototype development and integration) | Added anonymous visitor sessions and prepared the prototype files and starter documentation for the GitHub course repository. | Tested separate browser sessions and anonymous reservation behavior. |
| 24 November 2026 | OpenAI Codex | Tamim Hesham (prototype development and integration) | Pushed the prototype, starter README, and AI use log to the course repository. | Verified the GitHub branch and file tree. Built and ran the prototype package and checked role denial and SQLite persistence across a restart. |
| 24 November 2026 | OpenAI Codex | Tamim Hesham (prototype development and integration) | Set up the replacement course repository and prepared the build and local runner import as a pull request. | Compared the imported files with the existing prototype source and checked the pull request file list. |
| 28 November 2026 | OpenAI Codex | Tamim Hesham | [#6](https://github.com/TamimHesham/incs508-ws26-makerloan/pull/6) Clarified date-based reservation availability and displayed a damage block on existing reservations. | Codex tested the lending rules and built the prototype. Independent team verification is unrecorded. |
| 28 November 2026 | OpenAI Codex | Tamim Hesham | [#7](https://github.com/TamimHesham/incs508-ws26-makerloan/pull/7) Added a simulated borrower registration check for R09 in the prototype Demo guide. | Codex built the prototype and checked student and lecturer acceptance and visitor rejection. Independent team verification is unrecorded. |
| 28 November 2026 | OpenAI Codex | Tamim Hesham | [#8](https://github.com/TamimHesham/incs508-ws26-makerloan/pull/8) Fixed the live overdue transition and documented the overdue borrowing hold walkthrough. | Codex built the prototype and checked the deadline transition and borrowing hold with a controlled clock. Independent team verification is unrecorded. |
| 28 November 2026 | OpenAI Codex | Masa Bassem Zaki | [#9](https://github.com/TamimHesham/incs508-ws26-makerloan/pull/9) Prepared the catalog refresh, elapsed-time display, and R03 walkthrough. | Codex built the prototype locally. Tamim Hesham coordinated the Codex assistance. Masa committed the refresh change on 29 November. The hosted timing was recorded separately in [#13](https://github.com/TamimHesham/incs508-ws26-makerloan/pull/13). |
| 29 November 2026 | OpenAI Codex | Tamim Hesham (requester) | [#11](https://github.com/TamimHesham/incs508-ws26-makerloan/pull/11) Documented independent R12 negative and positive checks. | Verified the checkout rules locally with seeded records. |
| 29 November 2026 | OpenAI Codex | Tamim Hesham (requester) | [#10](https://github.com/TamimHesham/incs508-ws26-makerloan/pull/10) Clarified workspace totals and how report filters affect damaged equipment. | Checked output for filtered loan activity, unchanged totals, and the damaged-equipment table. |
| 29 November 2026 | OpenAI Codex | Tamim Hesham (requester) | [#12](https://github.com/TamimHesham/incs508-ws26-makerloan/pull/12) Added a mock finance register and linked it from the R15 walkthrough. | Checked that the six register IDs, names, and categories match the prototype inventory and that IDs are unique. |
| 29 November 2026 | OpenAI Codex | Tamim Hesham (requester) | [#13](https://github.com/TamimHesham/incs508-ws26-makerloan/pull/13) Recorded the hosted R03 catalog refresh result. | In one two-tab run, a camera booking changed the catalog status from Available to Reserved after a 104 ms refresh. The search stayed in place. |
| 30 November 2026 | OpenAI Codex | Tamim Hesham (requester) | Updated this log with PR references, contributor attribution and recorded verification. | Cross-checked the previous project conversations, PR descriptions and GitHub commit authors. |

## AI-assisted prototype output by PR

The team member column identifies who contributed the output through the merged PR. The tool column describes the documented AI assistance on the output. Individual tool sessions are recorded in the dated log where known.

| Team member | AI tool used on the output | Purpose and output | PR | Recorded verification |
| --- | --- | --- | --- | --- |
| Tameem Hesham Samy | OpenAI Codex | Prepared the Python packaging script and Node.js SQLite runner for the local demo. | [#1](https://github.com/TamimHesham/incs508-ws26-makerloan/pull/1) | Codex compared the files with the prototype and checked Python and JavaScript syntax. The integrated build was checked for role denial and persistence after restart. |
| Hania Baher Mostafa | OpenAI Codex | Prepared the hosted API and database schema for role checks and separate visitor sessions. | [#2](https://github.com/TamimHesham/incs508-ws26-makerloan/pull/2) | The prototype development log records role restriction, visitor isolation, and concurrent booking checks. |
| Masa Bassem Zaki | OpenAI Codex | Prepared shared lending rules for reservation conflicts, loan limits, overdue status, and safety briefings. | [#3](https://github.com/TamimHesham/incs508-ws26-makerloan/pull/3) | The prototype development log records checks for reservation conflicts, loan limits, overdue blocks, and safety clearance. |
| Masa Bassem Zaki | OpenAI Codex | Added the R03 catalog refresh and elapsed-time display and documented the two-tab test. | [#9](https://github.com/TamimHesham/incs508-ws26-makerloan/pull/9) | The local build passed. The follow-up [#13](https://github.com/TamimHesham/incs508-ws26-makerloan/pull/13) recorded one hosted refresh at 104 ms. |
| Omar Taha | OpenAI Codex | Prepared browser workflows for reservations, checkout, returns, safety briefings, and manager reports. | [#4](https://github.com/TamimHesham/incs508-ws26-makerloan/pull/4) | The prototype development log records reservation, damaged-return, safety-clearance, and report-filter checks. |
| Gizelle Mohamed | OpenAI Codex and ImageGen | Codex assisted with the catalog layout and styling. ImageGen produced six sample equipment images. | [#5](https://github.com/TamimHesham/incs508-ws26-makerloan/pull/5) | The merged PR contains the layout, stylesheet, and six images. Contributor-side visual verification is unrecorded. |

## Team prototype contributions

| Team member | Merged PRs | Contribution |
| --- | --- | --- |
| Tameem Hesham Samy | [#1](https://github.com/TamimHesham/incs508-ws26-makerloan/pull/1), [#6](https://github.com/TamimHesham/incs508-ws26-makerloan/pull/6), [#7](https://github.com/TamimHesham/incs508-ws26-makerloan/pull/7), [#8](https://github.com/TamimHesham/incs508-ws26-makerloan/pull/8), [#10](https://github.com/TamimHesham/incs508-ws26-makerloan/pull/10), [#11](https://github.com/TamimHesham/incs508-ws26-makerloan/pull/11), [#12](https://github.com/TamimHesham/incs508-ws26-makerloan/pull/12), [#13](https://github.com/TamimHesham/incs508-ws26-makerloan/pull/13) | Contributed the local runner, packaging scripts, and follow-up changes for reservations, eligibility, overdue loans, reports, and demo walkthroughs. Recorded the hosted R03 verification. |
| Hania Baher Mostafa | [#2](https://github.com/TamimHesham/incs508-ws26-makerloan/pull/2) | Contributed the hosted API and database schema. |
| Masa Bassem Zaki | [#3](https://github.com/TamimHesham/incs508-ws26-makerloan/pull/3), [#9](https://github.com/TamimHesham/incs508-ws26-makerloan/pull/9) | Contributed the shared lending rules and added the R03 catalog refresh with test instructions. |
| Omar Taha | [#4](https://github.com/TamimHesham/incs508-ws26-makerloan/pull/4) | Contributed the browser workflows for borrowers and staff. |
| Gizelle Mohamed | [#5](https://github.com/TamimHesham/incs508-ws26-makerloan/pull/5) | Contributed the catalog layout, styling, and sample equipment images. |


## Milestone 2 – Hania Baher Mostafa

- Date: December 10, 2026
- Branch: itr2/dashboard
- AI Tool: ChatGPT
- Purpose: Assistance with Git commands, branch setup,
  frontend code review, local environment setup,
  and prototype testing.
- Contribution: Integrated the provided My Borrowings
  dashboard and borrower actions into app.js and
  index.html, including reservation cancellation,
  loan extension requests, borrowing history,
  rebooking, and updated navigation.
- Verification: Reviewed the code differences and
  verified the dashboard and navigation in the
  browser-only prototype.
- Limitations: Full functional testing requires
  integration of the updated lending rules.
  Local server testing was blocked by missing
  test files referenced in the build script.