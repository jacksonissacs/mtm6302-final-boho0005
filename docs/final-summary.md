# Quiet Place · Technical summary

A saved spot has an ID, a name, a type, a noise level, a note and a favourite flag. Two cards can say “Garden bench” and refer to different places. Each card carries its own saved ID so the app can update the correct bench even after a sort.

## Seven JavaScript concepts

All functions below are in [app.js](../js/app.js).

| Concept | Where it appears | What it does |
|---|---|---|
| Variables and constants | `state`, `pendingAction`, `storageKey` | Keep track of the collection, a pending confirmation and the key used across visits. |
| Objects and arrays | `createSpot()`, `state.spots` | Bundle one place’s details together and keep all places in creation order. |
| Functions | `validateForm()`, `visibleSpots()`, `renderCard()` | Separate input checks, list selection and card creation so each has one job. |
| Logic and iteration | `validCollection()`, `visibleSpots()` | Check each saved record, reject duplicate IDs, select noise matches and put favourites first. |
| DOM updates | `render()`, `renderCard()` | Clone a template, insert user text with `textContent`, set the pressed state and replace the list. Update the count and empty message. |
| Events | `init()`, `handleConfirmation()` | Listen for submit, change, click and dialog close. A single listener on the list handles buttons on newly created cards. |
| Local Storage | `restoreState()`, `saveState()` | Read and validate JSON on startup. Write a proposed change before updating the screen. Clear removes only the project key. |

## How a filter affects saved data

Suppose the collection contains a silent library and a moderate café. Selecting Silent saves both spots and the word Silent. The view filters the array, then sorts that copy. This leaves the café in storage, ready to appear again when All is selected. Clear uses the full collection, including when the current filter shows zero results.

## Reflection

Updated December 17, 2026, after submission.

### As the StudyTrack client

In my brief, I wanted students to be able to mark a task complete even if they had never given it a due date. I replied to the developer’s questions on November 25. Looking back, the clearest way to explain a requirement like this is to give the developer a small test. Create a task without a date, mark it complete and check that the task still has no date. That gives us both a way to tell whether the feature works.

### As the Quiet Place developer

On December 8, the client said the prototype was easy to navigate and asked for checks on smaller phones, working controls and more visual detail. I kept the layout they liked. The labelled badges and stars already helped distinguish the cards, so I focused on whether long names, notes and buttons still fit at 320 px.

One decision the brief left open was what to do when someone adds a Moderate café while viewing Silent places. Switching to All would reveal the café but interrupt the search for a silent spot. I kept the filter and used the confirmation to name the new spot and explain how to see it.

Both roles taught me to ask what the user should see after an action. For StudyTrack, that meant a completed task with no date. For Quiet Place, it meant a clear confirmation even when the new card was hidden. The same question helped with failed saves. Keeping the draft until storage succeeds gives the student a chance to retry without retyping their note.
