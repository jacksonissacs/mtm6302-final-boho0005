# Quiet Place

Alan Bohore · boho0005 · MTM6302 · Final project

[Open Quiet Place](https://jacksonissacs.github.io/mtm6302-final-boho0005/) · [GitHub repository](https://github.com/jacksonissacs/mtm6302-final-boho0005) · [Try the example collection](https://jacksonissacs.github.io/mtm6302-final-boho0005/?view=examples)

A student with an hour between classes can save a library corner, café table or outdoor bench and find it again by noise level. Quiet Place is the assigned development project. StudyTrack was the separate client brief.

## Try it

1. Enter a place name, select its type and noise level, and choose **Add Spot**. The name can contain up to 50 characters. An optional note can hold 100. Duplicate names are allowed.
2. Choose **Silent**, **Quiet** or **Moderate**. The count reflects the visible cards. Choose **All** to see everything again.
3. Choose **Favourite** to move a spot to the top. Reload to check the star and filter. Choose **Favourited** to undo it.
4. Choose **Remove** on a card. Confirm to delete just that spot or press Escape to cancel.
5. **Clear All Spots** asks before removing the entire collection, including hidden spots. It resets the filter to All.

The regular page starts empty. **Explore example spots** opens a separate practice collection that resets on refresh. Use **Return to your spots** to get back to the saved list.

## Run locally

From the project folder, run `python3 -m http.server 8000`, then visit [localhost](http://127.0.0.1:8000/). HTML, CSS and vanilla JavaScript run directly in a modern browser. There are no build steps, application packages, API keys or network data requests.

## Data and limits

The user supplies each spot and judges the noise level. Local Storage holds the full array of spots, their unique IDs, favourites and the active filter in `mtm6302-quiet-place-state-v1`. Each successful change saves immediately. Clear removes just that key. A failed save keeps the last displayed collection and any form entries. Invalid saved data triggers a warning before the next save replaces it.

Use the same browser profile and site to return to your places. Clearing site data or ending a private session can remove the list. There is no account, backup or device sync. Reload a stale tab before changing the list. To correct an entry, remove it and add it again. Search and random selection were optional and are outside this release.

## Project record

- [Assigned brief, with personal details omitted](docs/milestone-2/assigned-brief.md) and [requirements](docs/milestone-2/requirements.md)
- [Planning PDF](docs/milestone-2/quiet-place-plan.pdf) and [editable plan](docs/milestone-2/quiet-place-plan.docx)
- Wireframes for [phones](docs/milestone-2/wireframes/mobile.png), [desktop](docs/milestone-2/wireframes/desktop.png) and [interaction states](docs/milestone-2/wireframes/interaction-states.png)
- [Communication and decisions](docs/milestone-2/communication-log.md) and [original acceptance plan](docs/milestone-2/acceptance-tests.md)
- [Milestone 3 prototype and verification](https://github.com/jacksonissacs/mtm6302-final-boho0005/tree/394cba04d0841407b60e51de9e1a4a448a1a464f/docs)
- [Technical summary and reflection](docs/final-summary.md) and [final test record](docs/testing-record.md)
- [HTML](index.html), [CSS](css/styles.css), [JavaScript](js/app.js) and [browser checks](qa/browser.cjs)

## Credits

The assigned client brief supplied the feature requirements and example places. The landscape and book are drawn in CSS. The interface uses system fonts. OpenAI ChatGPT and Codex assisted with planning, prototype development, final implementation, automated testing and documentation, including drafting the reflection. Playwright and Chromium were used for testing only.
