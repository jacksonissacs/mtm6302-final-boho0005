# Quiet Place · Final test record

December 16, 2026 · Chromium 156.0.8078.114 · Playwright · local HTTP server at the project subpath `/mtm6302-final-boho0005/`

The [acceptance plan](milestone-2/acceptance-tests.md) defines the inputs and expected results. T01–T22 passed in a fresh browser profile. T23 includes a separate public-site check. The [repository browser suite](../qa/browser.cjs) also passed all 11 groups in a second run with no console, request or page errors.

| Case | Result | Actual observation |
|---|---|---|
| T01 | Pass | All selected, blank fields, no cards and Clear disabled. |
| T02 | Pass | Library corner appeared unstarred. The form reset and the card survived reload. |
| T03 | Pass | Blank and spaces-only submissions focused Name and kept the note and stored data. |
| T04 | Pass | Each combination of missing selections focused the first missing field and retained the input. |
| T05 | Pass | Name lengths 49 and 50 and note lengths 99 and 100 worked. Excess input was limited. Direct overlength values also failed validation. |
| T06 | Pass | Two Garden bench entries received distinct IDs. An empty repeat added nothing. |
| T07 | Pass | Silent, Quiet, Moderate, All and All again returned 1, 1, 1, 3 and 3 cards. |
| T08 | Pass | A zero-match Silent filter survived reload. All restored the hidden Quiet card. |
| T09 | Pass | B moved above A, then returned below A. The star, feedback, pressed state and focus followed B. |
| T10 | Pass | Only the second duplicate retained its star and moved first on reload. |
| T11 | Pass | The prompt named the bench. Only the confirmed ID disappeared, including after reload. |
| T12 | Pass | Cancel and Escape returned focus to Remove and preserved the stored data and filter. |
| T13 | Pass | Removing the last card disabled Clear and left the list empty after refresh. |
| T14 | Pass | Cancelling Clear preserved the favourite and filter and returned focus to Clear. |
| T15 | Pass | Confirming Clear removed hidden records and the app key. An unrelated key survived. |
| T16 | Pass | Reloading, closing the tab and opening another restored the IDs, note, order, favourite and filter without old feedback. |
| T17 | Pass | Broken JSON, null, missing fields, invalid filter, duplicate IDs and a non-boolean flag produced a warning. A fresh add saved normally. |
| T18 | Pass | Tab, Shift+Tab, Space, Enter and Escape operated the controls. Focus stayed out of background controls during confirmation and moved to a surviving action afterward. |
| T19 | Pass | At 320, 375, 768 and 1440 px, cards used 1, 1, 2 and 3 columns. Long fields wrapped, all fields had labels, controls measured at least 44 px high and the page had no horizontal overflow. |
| T20 | Pass | Simulated read, write and removal failures showed a warning. Failed changes preserved the last saved data, filter and draft. |
| T21 | Pass | Adding a Moderate spot under Silent kept Silent selected. Feedback named the spot. All revealed both cards. |
| T22 | Pass | Clear remained available with zero matches. Confirmation erased hidden records and restored All. |
| T23 | Pass | The first Pages check lost a spot after refresh. Versioning the JavaScript and CSS URLs resolved the stale prototype behaviour. Reran T01–T22 and the 11 browser groups locally, then repeated the affected flows on Pages. |

Additional checks passed for example isolation, rendering markup as plain text and rejecting a stale tab’s attempt to overwrite newer data. Client testing, physical devices and other browser engines are outside these results.

## Published application check · December 16, 2026

[Quiet Place on GitHub Pages](https://jacksonissacs.github.io/mtm6302-final-boho0005/) · [Tested revision f4aaa26](https://github.com/jacksonissacs/mtm6302-final-boho0005/commit/f4aaa26f5ecbd82e5d8f31491085510a2bd82b06) · [Browser checks](https://github.com/jacksonissacs/mtm6302-final-boho0005/actions/runs/49965805502) · [Pages deployment](https://github.com/jacksonissacs/mtm6302-final-boho0005/actions/runs/49965802497)

1. Added Library seat, marked it as a favourite and selected Quiet. Added a Silent spot called Study booth. The confirmation explained how to see the hidden card.
2. Reloaded. Quiet and the starred Library seat remained. Choosing All revealed both spots.
3. Cancelled removal of Study booth, then confirmed it. After a refresh only Library seat remained.
4. Chose Moderate to hide the last card. Confirmed Clear All Spots. After another refresh the count was zero, All was selected and Clear was disabled.

## Repeat the browser suite

Run the site as described in the [README](../README.md). With Chrome installed and `playwright-core` available to Node, run `node qa/browser.cjs`. The suite uses a fresh browser profile. Set `BASE_URL` to the published project URL to repeat the checks after deployment. The output folder contains screenshots and a JSON result file.
