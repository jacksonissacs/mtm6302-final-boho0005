# Communication and decisions

Updated December 17, 2026, after submission. Dates below refer to the project events unless marked as a report date.

## Project timeline

| Date in 2026 | My role | Communication or decision |
|---|---|---|
| November 17 | StudyTrack client | My brief described how students should be able to track completion even when a task has no due date. |
| November 23 | Quiet Place developer | I reviewed the assigned brief, kept all five features and identified two questions about favourite order and filtering. The prototype included an empty first visit and a separate example collection. |
| By November 24 | Quiet Place developer | I had reported emailing the assigned client by this date. The exact send time and date of the first reply are unconfirmed. |
| November 25 | StudyTrack client | I replied to the developer’s questions about StudyTrack. |
| December 8 | Quiet Place developer | The client reviewed the Milestone 3 prototype. They found the layout clear, navigation easy to follow and the project direction consistent with the brief. Their three suggestions are recorded below. |
| December 16 | Quiet Place developer | Final testing covered responsive layouts, repeated interactions and storage. A refresh issue on GitHub Pages was fixed and retested. |

## Prototype feedback and final checks

| Client suggestion | How the final version addresses it |
|---|---|
| Check smaller mobile screens. | Tests at 320 and 375 px showed one column with no horizontal scrolling. At 768 and 1440 px, the cards used two and three columns. |
| Verify buttons and navigation links. | Browser checks covered adding, filtering, toggling favourites, cancelling and confirming deletion, clearing spots, opening examples and returning to saved spots. |
| Consider more visual detail. | I kept the existing landscape, labelled noise badges and favourite stars. The badges and stars help students scan the cards while keeping the layout the client liked. |

The December 8 review covers the prototype. A separate final-version invitation, final client acceptance and any instructor follow-up are undocumented. The available dates do not establish whether the 48-hour follow-up rule applied.

## Developer decisions

| Question from planning | Implemented decision | Reason and check |
|---|---|---|
| How should equally ranked favourites appear? | Preserve creation order within each group. | Unstarring a place returns it to a predictable position. T09 and T10 check order and identity. |
| What if a saved café falls outside the current filter? | Keep the active filter and tell the user to choose All to see the new spot. | The brief asks the app to remember the selected noise level. T21 checks that the new card is still available. |

Both choices are developer decisions within the existing brief. All five features remain in scope. The [browser results](../testing-record.md) record technical checks separately from client review.
