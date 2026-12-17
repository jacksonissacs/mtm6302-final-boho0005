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

The client brief gave a clear reason to allow duplicate names. A café can have a quiet table and a noisy counter. It left a smaller question open. If someone adds the counter while looking at Silent places, should the app switch filters? Keeping Silent respects the student’s choice, but an invisible new card can make a successful save look like a failure. The confirmation now names the spot and explains how to see it.

That example also shows how to make a feedback request more useful. Asking someone to save a café while Silent is selected and describe what they expect to happen gives them a specific decision to evaluate. The communication log distinguishes the reported outreach from the design decisions that still lack client confirmation.

The most useful technical lesson came from testing a failed save. Clearing the form as soon as the user clicks Add can cost them their note. Saving the proposed collection first means the app can leave the draft in place if storage is blocked. The same rule prevents a failed deletion from making a card disappear until the next refresh.
