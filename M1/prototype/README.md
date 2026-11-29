# MakerLoan prototype

Extract the source ZIP into `M1/prototype/`. From that directory, run the following commands with Python 3 and Node.js 24 or newer.

```sh
python3 scripts/build.py
node scripts/serve-local.mjs
```

Open http://127.0.0.1:4174/. The server uses the included sample records, a SQLite database under `.local/`, and the same lending and role checks as the hosted app. The SQLite file persists across server restarts. The runner is restricted to loopback and simulates a signed-in demo workspace so graders can run it without an account, installing packages, or providing credentials. Set `MAKERLOAN_PORT` if port 4174 is occupied.

For a quick browser-only demo, open `dist/index.html`. If the browser restricts storage on local files, serve the `dist` directory with `python3 -m http.server 8000` and open http://localhost:8000/.

The account menu switches between seeded university borrowers, the loan desk, the safety officer, and the manager. The Demo guide maps R01–R15 from the supplied features document to the workflows and can reset the sample data.

## Demo sequence

1. As Ahmed, search for CAM-00125 and reserve the Canon Camera for today. Switch to Lea and request the same dates to see the conflict.
2. As Sam, check the camera out to Ahmed, then return it as Damaged. Switch to Jonas and generate a report to find the camera flagged under Damaged equipment.
3. As Sam, attempt to check out the Cordless Drill to Lea. As Grace, record a power-tool briefing for Lea. Switch back to Sam and retry.
4. As Maya, attempt a reservation while her laptop is overdue. As Sam, return the laptop, then switch back to Maya and retry.
5. As Jonas, filter the report to Cameras or Returned loans and generate it again.
6. In a fresh demo, check the Digital Multimeter due date as Sam in Loan Desk. As Ahmed, reserve the multimeter for one day after that due date. Try the same date as Lea and confirm the conflict.
7. As Sam, mark the reserved multimeter Damaged. Confirm its catalog status is Unavailable and the reservation says Blocked — equipment damaged in both Sam’s and Ahmed’s Reservations views. Recording it as Good restores the reservation if it has not expired.

Role switching simulates university sign-in. Asset IDs are sample finance references. The public demo opens without sign-in. D1 keeps each browser’s sample records in a workspace identified by a secure 30-day cookie. It checks each operation against the selected demo role. The account switcher intentionally grants access to the seeded roles inside that workspace. The extracted offline demo stores records in the current browser profile. Existing browser-only data remains available in the offline demo. Reservation dates are inclusive and use the browser’s local time. Loan duration is measured as elapsed time. A briefing expires at the start of its first anniversary date (UTC in hosted mode). In-space items are eligible for desk checkout for use in the workshop.

For the course repository, place the extracted files in `M1/prototype/` and update prototype traceability against the team's final SRS. The AI-use note records this build for the team’s `AI-USE.md`.

## R10 and BR09 walkthrough

1. In a fresh demo, switch to Sam and check out the Canon Camera to Ahmed. Use the default checkout time and set the due time about two minutes ahead of the current time.
2. Stay on Loan Desk. The row starts as **Active** and becomes **Overdue** just after the recorded due time without a reload. The same loan appears under **Safety & overdue**.
3. Switch to Ahmed and attempt to reserve the Digital Multimeter for a date after its current loan is due. Expect a message requiring the overdue item to be returned first. As Sam, try checking out the available VR Headset to Ahmed and expect the same borrowing hold.
4. As Sam, check in the camera. As Ahmed, retry the reservation and confirm the hold cleared.

## R03 availability timing

1. Open the hosted demo in two tabs in the same browser profile and workspace. Use Ahmed’s sample account in both tabs.
2. In tab A, search for CAM-00125 and confirm it shows **Available**. In tab B, reserve it for today.
3. In tab A, click **Refresh availability**. Confirm the search and filters remain selected and the camera shows **Reserved**. Record the displayed refresh time and whether it is under 3,000 ms.
4. Repeat with fresh demo data and record each result.

| Environment and browser | Run 1 | Run 2 | Run 3 | Result |
| --- | --- | --- | --- | --- |
| Hosted MakerLoan, Chrome, 29 November 2026 | 104 ms | — | — | Passed in the observed two-tab run |
## R12 loan limits and briefing expiry

Start each scenario with fresh demo data so earlier checkouts do not affect the result.

1. **Seven-day limit.** As Sam, check out the Canon Camera to Ahmed. Set its due time eight days after checkout and submit. Expect a message requiring a due time within seven days. Change the due time to two days after checkout and confirm it succeeds.
2. **Three open loans.** Lea starts with the Digital Multimeter checked out. As Sam, check out the available Canon Camera and collect the Arduino Starter Kit under Lea’s existing reservation. Confirm that Lea now has three open loans. Try checking out the VR Headset to Lea for in-space use. Expect the three-open-loan rejection. Return the camera and retry the VR Headset checkout.
3. **One-year briefing validity.** As Grace, record a power-tool briefing for Ahmed dated more than one year ago. Confirm that his briefing is marked Expired. As Sam, try checking out the Cordless Drill to Ahmed and expect the safety briefing rejection. As Grace, record a briefing dated today. Repeat the drill checkout as Sam and confirm it succeeds.

## R15 sample finance asset register

This mock register represents the identifiers supplied by Finance for the demo inventory. To verify the mapping, search each asset ID in Equipment and compare its name and category with the corresponding row.

| Finance asset ID | Equipment | Category |
| --- | --- | --- |
| CAM-00125 | Canon Camera | Cameras |
| PWR-00231 | Cordless Drill | Power tools |
| VR-00048 | VR Headset | VR headsets |
| MSR-00108 | Digital Multimeter | Measuring instruments |
| ELC-00072 | Arduino Starter Kit | Electronics kits |
| LAP-00317 | Workshop Laptop | Laptops |

## Backend build

Run `python3 scripts/build.py` to generate the Worker in `build/server/index.js`. The hosted Worker needs the `DB` D1 binding and the schema in `drizzle/0000_demo_state.sql`. Anonymous sessions use a secure cookie. The Sites gateway can also supply a verified signed-in identity.


## What the prototype simulates

- The account switcher uses seeded university students and staff, including a lecturer. The server checks the selected demo role for each operation. The demo roles act on sample records within the current browser session.
- Equipment IDs represent existing finance identifiers. The demo uses a fixed sample inventory with distinct IDs.
- The server computes overdue status from the due time as records are read. It rejects conflicting reservations and invalid loan actions before saving. A database revision check prevents two concurrent writes from overwriting each other.
