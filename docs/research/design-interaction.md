# Interaction and feedback in business apps

Status: research (2026-12-14).

This note covers how business apps respond to people: response time thresholds, optimistic updates, loading and progress
feedback, control states, affordances, drag and drop, keyboard shortcuts and command palettes, selection and bulk actions,
undo, motion, notifications, real-time collaboration cues, offline and sync states, and the common mistakes. It draws on
the Nielsen Norman Group (including Jakob Nielsen's response time limits, after Robert Miller's 1968 work), Material 3,
Apple's Human Interface Guidelines, Fluent 2, IBM Carbon, GOV.UK, the WAI-ARIA Authoring Practices and WCAG 2.2.
Everything is written in our own words; sources are cited by name only. Claims marked *(unverified)* were not confirmed
against a current page. Each section ends with how to apply it in StateUI.

## Summary

| Rule | In short |
|---|---|
| 0.1 s | Feels instant: show the result directly, no indicator |
| 1 s | Flow kept: no spinner needed, but show the action registered |
| 10 s | Attention limit: show progress with an estimate and a way to cancel |
| Optimistic updates | Show the change at once when it almost always succeeds; roll back visibly on failure |
| Loading | Skeletons for layout, spinners for short waits, progress bars for long ones |
| States | Every control has rest, hover, focus, pressed, selected and disabled states that differ visibly |
| Disabled | Explain why, or keep enabled and validate on use |
| Drag and drop | Always with a keyboard and menu alternative |
| Shortcuts | Standard chords, discoverable in tooltips, menus and a palette |
| Bulk actions | Select, see the count, act, undo |
| Undo over confirm | Confirm only what cannot be undone |
| Motion | 100 to 300 ms, eased, for orientation and feedback; none under reduced motion |
| Notifications | Inline for errors, banners for page-wide states, toasts for brief confirmations |
| Collaboration | Show who is here and what they are editing; resolve conflicts without loss |
| Offline | Say it, keep working where possible, show what waits to sync |

## Response time

### Response time thresholds: 0.1, 1 and 10 seconds
Response time thresholds describe how people perceive delay, a model Jakob Nielsen popularised from Robert Miller's
research. Under about 0.1 second a response feels instantaneous, as if the person caused it directly: typing, toggling,
selecting, opening a menu. Under about 1 second the person notices the delay but keeps their train of thought; no special
indicator is needed beyond the control's own pressed state. Up to about 10 seconds people stay focused on the task but need
feedback that work is happening. Beyond 10 seconds they switch attention, so the app should show progress, an estimate,
and a way to cancel or continue in the background. These limits are rough perceptual bands, not precise laws, and they
have held for decades.

In StateUI: local state changes render synchronously, within the first band; server work needs feedback from the second.

### Designing for each response time band
Each response time band calls for a different kind of feedback. For direct manipulation (typing, toggles, drag, selecting
a row) aim for under 100 ms and give no indicator. For actions that call the server (save, search, filter on the server),
show the pressed state immediately and, if the result takes more than about 1 second, a busy indicator on the control or
area that will change. For reports, imports, exports and bulk operations, show a determinate progress bar if the length
is known, keep the rest of the app usable, and notify when done. Avoid flashing an indicator for very short waits: wait
about 300 to 500 ms before showing a spinner, and once shown keep it at least about 500 ms so it does not flicker
*(unverified as a standard; common practice)*.

In StateUI: `button` takes `busy`, which shows a spinner in place of the label and ignores presses while work runs.

### Perceived performance
Perceived performance is how fast an app feels, which can differ from how fast it is. Show content progressively: the
layout and headings first, then data as it arrives. Keep layout stable so items do not jump as data loads. Start work
early (load the next page of a list as the person nears its end, prefetch the record a person hovers). Respond to the
press at once even when the result is slow. Animate the change into place briefly rather than popping. Precise but slow
is often worse than a fast answer refined later: show cached data at once, then update. Avoid blocking the whole screen
for work that affects one area.

In StateUI: `skeleton` holds the place of content while it loads to avoid a layout jump; `table` loads rows for the
window in view from a paged source.

## Optimistic updates and saving

### Optimistic updates show the change immediately
An optimistic update applies a change on screen before the server confirms it, on the bet that it will succeed. It suits
frequent, low-risk actions that almost never fail: starring, reordering, ticking a task, renaming, editing a field,
moving a card. The interface feels instant and people keep their flow. The cost is honesty on failure: when the server
rejects the change, the app must roll it back visibly and say why ("Could not move the card: you no longer have access"),
not silently revert. Do not use optimistic updates for actions whose failure is common or costly: payments, sending
messages to customers, irreversible deletes, anything with server-side validation people cannot predict. For those, show
pending, then the result.

In StateUI: a change is in state at once and synced to the server; `toastRegion` carries the texts shown when a change
was not accepted (`_rejectedText`) or not yet stored (`_unsavedText`).

### Saved means durable: autosave and save states
Saving feedback tells people whether their work is safe. With autosave, show a quiet status near the content: "Saving",
then "Saved" with a time, and "Not saved" with a retry when it fails. Say "Saved" only once the change is stored where it
survives a crash, not when it was merely sent. With explicit save, keep the save button enabled and show unsaved changes
(a dot on the tab, "Unsaved changes"), and warn before leaving with unsaved work. Never lose input on an error: keep the
form filled and point to the problem. In collaborative apps, autosave is the norm and a save button is a source of
conflicts.

In StateUI: a save-data step with `as` gives its accepted result once the write is durable, so a machine moves to "saved"
only then; `"await": "applied"` gives the result as soon as the write is in the state, for steps nobody waits on.

## Loading and progress

### Loading feedback: skeletons, spinners and progress bars
Loading feedback should match the wait and what is loading. A skeleton screen (grey shapes where content will appear)
suits page and list loads: it shows the layout, avoids jumps and makes waits feel shorter. A spinner suits short,
indeterminate waits on one control or area, roughly 1 to 10 seconds. A determinate progress bar suits long work with a
known size: uploads, imports, exports, batch jobs; show the percentage or "120 of 450 rows". An indeterminate bar suits
long work of unknown length. Never block the whole screen with a spinner when only one area is loading. Put the indicator
where the result will appear. Replace the indicator with the content or a clear error, never with nothing.

In StateUI: `skeleton` for content, `spinner` (a ring or pulsing dots, stopped under reduced motion), `progress`
(`shape: "bar" | "ring"`, `value`, `max`, `indeterminate`, `showValue`), and `stat` with `loading: true`.

### Progress for long-running tasks
Long-running tasks, beyond about 10 seconds, need more than a spinner. Show what is happening in words ("Importing 1,240
customers"), a determinate measure if possible, an estimate of time remaining when it is reliable, and a cancel action.
Let the person leave the screen and keep working; tell them when the task finishes with a notification that links to the
result. Show partial results as they arrive (rows imported so far, errors found so far). At the end, summarise: what
succeeded, what failed and why, and what to do about the failures, with a way to download or fix them. Multi-step work
should show which step is running.

In StateUI: `progress` with `value` and `max` for known work; `steps` shows the steps of a running task with each one's
status; `toastRegion` announces completion with an action node linking to the result.

## Control states and affordances

### Interactive states: hover, focus, pressed, selected, disabled
Interactive states tell people what a control will do and what it is doing. Every interactive element needs distinct
rest, hover (pointer over it), focus (keyboard on it), pressed (being activated), selected or checked (chosen), and
disabled (not available) states. Material 3 models these as state layers of increasing opacity over the control; Fluent
and Carbon use similar tokens. Hover is a hint and never carries essential information, since touch screens have no hover.
Focus must be visible and distinct from hover and selected. Selected must differ from focus, so a person can tell the
chosen row from the one the keyboard is on. Show pressed feedback within 100 ms. States must not rely on colour alone:
add a check mark, weight or outline.

In StateUI: library components draw their states from theme tokens (for example `sheet.selection.fill` and
`commandpalette.active.fill`); a custom theme keeps each state visible in every mode.

### Disabled controls and their alternatives
A disabled control shows an action exists but is not available now. Disabled buttons cause confusion when nothing says
why: people click, nothing happens, and they cannot find what is missing. Prefer keeping the primary action of a form
enabled and validating on press, showing what to fix. When a control must be disabled (a permission, a state such as "no
rows selected"), explain why near it or in a tooltip that also appears on focus. Disabled controls are usually exempt
from contrast rules and often skipped by keyboard focus, so people using screen readers may not know they exist; a
control that is focusable but announces as unavailable is easier to discover. Hide actions people can never use; disable
those they could use later.

In StateUI: `button` takes `disabled`; with `busy` it stays focusable while ignoring presses.

### Affordances and signifiers
An affordance is what an element lets you do; a signifier is the visible cue that tells you, a distinction Don Norman
draws. Buttons look pressable (a filled or outlined shape, a verb label), links look like links (colour plus underline in
text), fields look like fields (a visible boundary), draggable items show a handle or a grab cursor, and editable text shows
an edit cue on hover and focus. Flat design that removes these cues makes people hunt; the Nielsen Norman Group found
flat, weak signifiers slow people down and cause missed actions. Keep cues consistent across the app, label icon-only
buttons with tooltips, and never style non-interactive text like a link or a button.

In StateUI: use `button` for actions and `link` for navigation; `editableText` edits a text in place; `tooltip` labels an
icon-only control on hover and focus, and a button's `shortcut` shows a key hint in its tip.

## Direct manipulation

### Drag and drop with keyboard and menu alternatives
Drag and drop moves or reorders items by pointer: kanban cards between columns, rows in a priority list, files into an
upload area, shapes on a canvas. It needs clear cues: a handle or grab cursor, the item lifting while dragged, a preview of
where it will land, valid drop targets highlighted and invalid ones refused, auto-scroll near the edges, and Escape to
cancel. Drop should be undoable. Every drag needs an alternative that works without dragging, required by WCAG 2.2
success criterion 2.5.7: a "Move to" menu, move up and down buttons, a column select, or keyboard pick-up (Space), arrow
keys, and drop (Space), with each step announced to screen readers. On touch, use a long press or a handle so dragging does
not fight scrolling.

In StateUI: `board` cards move by pointer and keyboard; drawing shapes with `interactive: true` and `draggable` write
their final position once on release; `fileField` takes uploads; give cards a menu or a status select as well.

### Inline editing and direct manipulation of values
Inline editing changes a value where it is shown, without opening a form: a cell in a table, a title on a page, a status
chip. It suits quick, frequent edits of simple fields. Show an edit cue on hover and focus, open the editor on click,
Enter or F2, save on Enter or on leaving the field, cancel on Escape, and show the saved or error state in place. Validate
before saving and keep the editor open with the message on error. Do not use inline editing for fields with complex
rules, dependent fields or effects people should review; open a form instead. Make clear what is editable so people do not
edit by accident.

In StateUI: `table` columns take `edit` (text, number, date, select, check) with validation and `_errors` texts;
`editableText` edits a text in place; the `sheet` edits cells with Enter and Escape.

## Keyboard shortcuts and command palettes

### Keyboard shortcuts for frequent actions
Keyboard shortcuts let frequent users act without the mouse. Use the standard chords people already know: Ctrl or Cmd
plus S to save, Z to undo, Shift+Z or Y to redo, F to find, K for a command palette, Enter to submit, Escape to close or
cancel, and arrow keys within lists and grids. Do not override browser or screen reader keys. Single-letter shortcuts (J
and K to move, E to edit) are fast but must be possible to turn off or limited to when a list has focus, under WCAG 2.2
success criterion 2.1.4, and must never fire while typing in a field. Make shortcuts discoverable: show them in tooltips,
menus and the command palette, and offer a help screen listing them (often opened with "?").

In StateUI: a key binding is an `on` entry named `key.<chord>` (`mod` is Ctrl, or Cmd on a Mac); while typing only Escape,
the f-keys and modifier chords fire; `$.runtime.keys` lists every binding with its label for a help screen (guide topic
`shortcuts`).

### Command palette for search and actions
A command palette is a search box, usually opened with Ctrl or Cmd plus K, that lists commands and destinations and runs
the chosen one. It gives power users one place to reach any action without learning the navigation, and it doubles as a
shortcut reference when each command shows its chord. Group commands (Navigate, Create, Actions), match on synonyms as
well as labels, rank recent and frequent commands first, and show the result count. Arrow keys move, Enter runs, Escape
closes and returns focus. The palette complements visible navigation and buttons; it never replaces them, since many
people will never open it.

In StateUI: `commandPalette` is a modal search over grouped commands, each with a label, icon, group, shortcut and
keywords; Enter raises `run` with the command's key; bind `key.mod+k` to its `open` command.

## Selection and bulk actions

### Selection patterns in lists and tables
Selection lets people pick one or more items before acting. Single selection highlights the chosen item, often opening it
in a detail pane. Multiple selection uses checkboxes, which are visible and work on touch; Shift+click selects a range and
Ctrl or Cmd+click toggles one item, as in file managers. A header checkbox selects all visible items and shows a mixed
state when some are selected. Keep selection when sorting or paging, and say how many are selected, including items not on
screen. Distinguish the selected state from the focused and hovered states. Escape or a clear button clears the selection.

In StateUI: `table` takes `selectable: "single" | "multi"`, writes `selected`, and has `selectAll` and `clearSelection`
commands; `list` offers selection and a current record.

### Bulk actions on selected records
Bulk actions apply one action to many records: assign, change status, tag, export, archive, delete. Show a bar when
records are selected, with the count ("12 selected"), the actions, and a clear action. After "select all on this page",
offer "Select all 1,240 matching records" explicitly. For actions on many records, show progress and a summary at the
end, including records that failed and why ("10 updated, 2 skipped: locked"). Make bulk actions undoable where possible;
confirm only bulk actions that cannot be undone, and state the number in the confirmation ("Delete 240 invoices?").
Run long bulk actions in the background and keep the list usable.

In StateUI: `actionBar` shows while records are selected, with the count, the actions and a way to clear; `table`'s
`delete` command removes rows; `confirmDialog` asks before irreversible ones.

## Undo and confirmation

### Undo over confirmation dialogs
Undo is usually better than asking for confirmation. Confirmation dialogs interrupt every action to guard against the rare
mistake, and people learn to click through them without reading, so they stop protecting anyone. Undo lets the action
happen at once and makes the rare mistake cheap to fix. Use undo for archive, delete to trash, move, status changes, bulk
edits and dismissals: perform the action, show a toast with "Undo" for several seconds, and keep the data recoverable for
longer (a trash or history). Keep confirmations for actions that truly cannot be undone (permanent deletion, sending
money or messages to customers, cancelling a subscription) and for actions with large consequences. The Nielsen Norman
Group and Material 3 both recommend this split.

In StateUI: `toastRegion` messages take an `action` node, so a toast can offer Undo; `sheet` has `undoEdit` and
`redoEdit` with `canUndo` and `canRedo`; `richTextField` and `paintField` have undo and redo.

### Writing confirmation dialogs that work
When a confirmation is needed, write it so people read it. Title the dialog with the action and object as a question
("Delete the Acme account?"), say the consequence in one sentence ("Its 34 invoices and contacts will be deleted. This
cannot be undone."), and label buttons with verbs ("Delete account", "Cancel"), never "Yes" and "No" or "OK". Make the
destructive button visibly destructive and not the default focus. For very destructive actions, ask the person to type
the name of the thing. Never chain several confirmations. A confirmation that appears for every routine action trains
people to ignore it.

In StateUI: `confirmDialog` (and `universal.composed.confirmDialog`) asks the user to confirm or cancel before an action
goes ahead; give it a title with the object and verb-labelled buttons.

## Motion

### Motion durations and easing
Motion in interfaces should be quick and eased. Most transitions take 100 to 300 ms: small changes (a checkbox, a hover,
a fade) about 100 ms, medium changes (a menu opening, a panel expanding) about 200 to 250 ms, and large ones (a full-screen
sheet, a page transition) up to about 400 to 500 ms. Material 3, Fluent and Carbon publish similar duration scales.
Longer feels sluggish and delays work; shorter than about 100 ms reads as a jump. Use easing rather than linear movement:
elements entering decelerate (fast start, slow end), elements leaving accelerate, and elements moving within the screen use
a standard ease in and out. Exits can be a little faster than entrances.

In StateUI: the theme's motion tokens are `motion.duration.fast` (100 ms), `base` (200 ms) and `slow` (400 ms), and
`motion.easing.standard`, `enter` and `exit`; a `chart`'s `transition` takes a duration of fast, base or slow and one of
those easings.

### The purpose of motion: orientation and feedback
Motion earns its place by helping people understand what happened. Use it for orientation (where something came from or
went: a panel sliding from the edge it lives at, a row moving to its new sorted position, a card flying to the column it
was moved to), for feedback (a press, a successful save, a value changing in a chart), and for continuity (keeping a
person's place when the layout changes). Do not use motion for decoration: bouncing icons, looping animations, elaborate
page transitions and parallax slow work and distract in an app people use all day. Animate one thing at a time where
possible, and never make people wait for an animation before they can act.

In StateUI: `chart` `transition` animates marks to new values when records change, so the eye follows the change rather
than seeing a redraw.

### Reduced motion
Reduced motion is an operating system setting people turn on because motion makes them dizzy or nauseous, or because it
distracts them. Apps should honour `prefers-reduced-motion: reduce` by removing movement across the screen, zooms,
parallax, autoplaying animation and spinning, and replacing them with instant changes or short opacity fades. Feedback
that carries meaning remains, in a calmer form. Never flash more than three times per second (WCAG 2.2 success criterion
2.3.1). Autoplaying content that moves for more than 5 seconds needs a pause control (success criterion 2.2.2). Offering an
in-app motion setting as well helps people on shared or managed devices.

In StateUI: the host reads `prefers-reduced-motion` and applies the theme's `reduced` overlay, setting every motion
duration to 0 ms; `$.theme.active.motion` is linkable, so a settings control can switch it; `spinner` stops under reduced
motion; 3D animation events are raised only while motion is not reduced.

## Notifications and messages

### Toasts, banners and inline messages: choosing the right one
Messages belong in different places by scope and urgency. Inline messages sit next to the thing they are about: a field
error, a warning on a card, an empty state; use them for anything tied to one element. Banners (alerts across the top of a
page or section) state page-wide or system-wide conditions that persist: offline, trial ending, maintenance, a record
locked by someone else; they stay until the condition ends or the person dismisses them. Toasts (snackbars) are brief,
transient confirmations of an action just taken: "Invoice sent", "3 items archived. Undo". Modal dialogs are for decisions
that must be made before continuing. Notification centres hold messages people may need later.

In StateUI: `alert` is an inline message with a tone, icon, title, actions and dismissal; `toastRegion` shows toasts
raised by its `show` command from named `messages`; `modal` and `confirmDialog` for decisions.

### How long toasts should stay
A toast's duration should give people time to read it and act on it. Common practice is about 4 to 10 seconds, longer for
toasts with an action such as Undo; Material 3 suggests 4 to 10 seconds *(unverified)*. Pause the timer while the pointer
is over the toast or it has focus. Let people close it. Show at most a few at once and queue the rest. Toasts that vanish
before a slow reader or a screen reader user can act fail WCAG timing rules unless the information is available elsewhere;
keep an activity log or make the action available on the item itself. Place toasts consistently, usually at the bottom
or a top corner, away from primary controls they could cover.

In StateUI: `toastRegion` takes `duration` in milliseconds (0 keeps a toast until closed; unset, danger toasts stay and
others leave after 5 seconds), `max` toasts on screen with a queue beyond it, and `position`.

### Errors that need action are not toasts
An error that needs the person to do something should never be only a toast. A toast disappears, often outside the area
the person is looking at, and may not be announced. Put validation errors inline next to the field, with a summary at the
top of the form. Put errors about a whole page or the connection in a persistent banner. Put an error about one record or
one tile in that record or tile, with a retry. Write error messages that say what happened, why if known, and what to do
next, in plain words, with no codes alone and no blame. Keep the person's input. A toast may confirm a recovered state
("Reconnected") but not carry the error itself.

In StateUI: `alert` with `tone: "danger"` and an action node for persistent errors; field and table edit errors inline;
`toastRegion` for brief confirmations only.

### Notification volume and interruption
Notification volume decides whether people read notifications at all. Every notification interrupts; too many train people
to ignore them, including the important ones. Notify only about things that need attention or that the person asked to
follow. Group repeated events ("5 new comments on Order 1042"). Let people choose channels and frequency per type
(in-app, email, push, digest) and mute threads. Distinguish urgent from informational by placement and tone, not by
making everything red. Badge counts should count actionable items and clear when they are seen. Never use notifications
for marketing inside a work tool.

In StateUI: `badge` shows a count next to a link or icon; keep notification preferences as per-user persona data.

## Real-time collaboration

### Presence: showing who else is here
Presence cues show who else is viewing or editing the same record, document or board, so people do not work at cross
purposes. Show avatars of current viewers at the top of the shared object, with a "+N" for more. Show where each person is:
a coloured cursor or selection outline on canvases and spreadsheets, a "Maria is editing" marker on a form section or table
cell, a typing indicator in chat. Give each person a stable colour for the session, with their name on hover and focus.
Remove a person's cues promptly when they leave. Presence data is high frequency and should not be stored as history.

In StateUI: `avatarGroup` shows who is viewing with a `+N` for the rest; `$peers` links read what the peers of a shared
branch have at a path (`$peers.mousePosition`); pointers, presence and typing go in the app's ephemeral list so they are
shared but never stored.

### Conflicts and concurrent edits
Concurrent edits happen when two people change the same thing. Prevent most conflicts by syncing at the field level, so
edits to different fields of a record merge without asking. For the same field, last write wins is acceptable for simple
values when people see the change arrive; show who changed it. For long text and documents, merge character by character
(as collaborative editors do). For records with business rules, lock softly: show "Ali is editing this invoice" and let
others view or take over with a warning. When a conflict cannot be merged, never discard either version silently: show
both and let the person choose, or keep the loser in history. A change rejected by the server must be visible.

In StateUI: changes sync per path, so edits to different fields merge; `toastRegion` carries the text shown when a change
was not accepted (`_rejectedText`) and when one was sent for approval (`_requestedText`).

### Live updates without disrupting work
Live updates bring other people's changes onto the screen as they happen. They should not move what the person is reading
or acting on. Insert new rows without shifting the row under the pointer, or show "3 new items" and insert them on request.
Do not reorder a list the person is scrolling. Highlight changed values briefly so they are noticed. Never replace the
contents of a field the person is typing in. Update counts and charts in place with a short transition. For screen reader
users, announce meaningful changes politely, not every tick.

In StateUI: state changes from other devices render in place; `chart` `transition` eases values to new positions; keep
the selected record in `selected` by key so it survives reordering.

## Offline and sync

### Offline and sync states
Offline and sync states tell people whether their work is reaching the server. Show the connection state quietly when
all is well, or not at all, and clearly when it is not: a banner or status saying "Offline: changes will sync when you
reconnect", and a count of changes waiting. Keep the app usable offline where the data is local: reading, editing and
queueing changes. Disable or explain actions that need the server (payments, sending, searching data not held locally).
When the connection returns, sync automatically, show "Synced" briefly, and surface any change the server rejected with
the reason and a way to fix it. Never show "Saved" for a change that is only queued locally. Field apps (delivery,
inspection, warehouse) need this most.

In StateUI: the host writes `$.runtime.sync` with `mode`, `status` (`standalone`, `connecting`, `online` or `offline`)
and `waiting` (the changes not yet sent); link a `badge` or `alert` to it.

### Retrying failed requests
Retrying handles transient failures without bothering the person. Retry idempotent requests automatically a few times
with growing delays, then show the failure with a manual retry. Never retry non-idempotent actions (payments, sending a
message) automatically unless the server guarantees no duplicates. Keep the person's input through retries. Say plainly
what failed and offer the next step: retry, save a draft, or contact support. Show partial success for batches. A timeout
is not proof the action failed; check before offering to repeat it.

In StateUI: a request effect calls a server route (guide topic `requests`); a machine can move to a failed state with the
reason and offer a retry button.

## Common mistakes

### Common interaction and feedback mistakes
Interaction in business apps often fails in these ways:
- No feedback on press, so people press again and submit twice.
- A full-screen spinner for work that affects one area.
- Spinners that flash for 50 ms, or skeletons that never resolve.
- "Saved" shown before the save is durable.
- Optimistic updates that revert silently on failure.
- Disabled buttons with no explanation.
- Actions available only on hover or only by dragging.
- Shortcuts that fire while typing, or override browser and screen reader keys.
- Confirmation dialogs on every routine action, and none on the irreversible one.
- Toasts for errors that need action, or toasts that vanish in 2 seconds.
- Decorative or slow animations, and motion that ignores reduced motion.
- Live updates that shift the row under the pointer.
- Offline state hidden until a save fails.

In StateUI: check each flow with `ui_interact` (click, key, drag) and `ui_screenshot` before and after, and read events
with `ui_events_read` to see what a person's actions raised.

## Sources

- Nielsen Norman Group: [response times: the 3 important limits](https://www.nngroup.com/articles/response-times-3-important-limits/),
  [progress indicators](https://www.nngroup.com/articles/progress-indicators/),
  [skeleton screens](https://www.nngroup.com/articles/skeleton-screens/),
  [confirmation dialogs](https://www.nngroup.com/articles/confirmation-dialog/),
  [drag and drop](https://www.nngroup.com/articles/drag-drop/),
  [flat design and signifiers](https://www.nngroup.com/articles/flat-ui-less-attention-cause-uncertainty/),
  [animation duration](https://www.nngroup.com/articles/animation-duration/),
  [indicators, validations and notifications](https://www.nngroup.com/articles/indicators-validations-notifications/).
- Robert B. Miller: "Response time in man-computer conversational transactions" (1968).
- Don Norman: *The Design of Everyday Things* (affordances and signifiers).
- Material 3: [states](https://m3.material.io/foundations/interaction/states/overview),
  [motion](https://m3.material.io/styles/motion/overview), [snackbar](https://m3.material.io/components/snackbar/overview),
  [progress indicators](https://m3.material.io/components/progress-indicators/overview).
- Apple Human Interface Guidelines: [motion](https://developer.apple.com/design/human-interface-guidelines/motion),
  [feedback](https://developer.apple.com/design/human-interface-guidelines/feedback),
  [drag and drop](https://developer.apple.com/design/human-interface-guidelines/drag-and-drop).
- Fluent 2: [motion](https://fluent2.microsoft.design/motion), [toast](https://fluent2.microsoft.design/components/web/react/core/toast/usage).
- IBM Carbon: [motion](https://carbondesignsystem.com/elements/motion/overview/),
  [notifications](https://carbondesignsystem.com/patterns/notification-pattern/),
  [loading](https://carbondesignsystem.com/patterns/loading-pattern/).
- GOV.UK: [notification banner](https://design-system.service.gov.uk/components/notification-banner/),
  [error summary](https://design-system.service.gov.uk/components/error-summary/).
- W3C: [WCAG 2.2](https://www.w3.org/TR/WCAG22/), [WAI-ARIA Authoring Practices Guide](https://www.w3.org/WAI/ARIA/apg/).
- MDN: [prefers-reduced-motion](https://developer.mozilla.org/docs/Web/CSS/@media/prefers-reduced-motion).
