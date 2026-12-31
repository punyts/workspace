# Communication

Status: the platform it rests on is built (2026-12-29); the models, the stream logic and the inbox app are built through
the MCP next. It replaces the library's `common.communication` bundle (1.0.0).

Asked for on 2026-12-29: "take any communication method, email, IM, text,
eventually phone, and abstract it into a single stream of communication that
can be consumed any way wanted. … Our MVP is just a way to IM communicate like
slack or team."

## What exists

- **The library bundle** `common.communication` (`library-data/scripts/common.mjs`): the references `channel`
  (`email`, `phone`, `chat`, `letter`, `meeting`, `sms`) and `direction`, the models `thread` (subject, with, updated)
  and `message` (with `from` and `to` as strings and a `read` flag), sample data, and the patterns `inbox`,
  `threadView`, `composer` and `contactTimeline`. This design replaces the two models and the patterns with a new
  version; `statenet-library.md` changes to match.
- **Where a party is reached:** `universal.contactMechanism` (subtypes `emailAddress`, `telecomNumber`,
  `socialHandle`), related to a party by `universal.contactUse`.
- **Who made a change:** the authority records `change.actor`, an owner number, on every change, and gives whoever
  adds a record a `created` write right on it ([statenet-record-field-rights.md](statenet-record-field-rights.md)).
- **Shared live values:** `@share` and `$peers` share a value among the people whose `by` path matches
  ([state-definitions-and-instances.md](state-definitions-and-instances.md)). A plain ephemeral path reaches only
  one person's own views, since each person has their own instance.
- **Components:** `messageList` (sticky end, a "New messages" button, typing dots), `message`, `composer`, and the
  composed `universal.composed.chatView` in the library seed.
- **Outside services:** `ServerMail` (`statenet/src/edge/hardip/mail/`, over the mail primitive's `MailDelivery`, SES)
  sends only the platform's own mail. Connections and the `$.functions.host.http` effect call outside REST APIs; their
  hooks receive webhooks (G3).

## Design

Who is speaking, what they are speaking about and how it travels are separate.

```mermaid
graph LR
  Party -->|reached at| ContactMechanism
  Party -->|member of| Conversation
  Conversation -->|holds| Thread
  Thread -->|holds| Message
  Party -->|sends| Message
  Message -->|tracked by| Delivery
  Party -->|has read to| ReadPosition
```

| Part | What it is | Main fields |
|---|---|---|
| `common.party.party` | A person or organization | from the library |
| `universal.contactMechanism` | Where a party is reached | from the library; the channel follows from the subtype |
| `common.communication.conversation` | A direct, group or room | kind (`direct`, `group`, `room`), name |
| `common.communication.member` | A party in a conversation | conversation, party, role, joinedAt |
| `common.communication.thread` | The main thread, a topic, an email subject or a call | conversation, kind (`main`, `topic`, `email`, `call`), subject, startedAt, endedAt |
| `common.communication.message` | One thing said | thread, sender, contactMechanism, channel, direction, contentKind, body, sentAt, editedAt |
| `common.communication.delivery` | One send to one address | message, contactMechanism, state, providerId |
| `common.communication.readPosition` | How far a party has read | thread, lastRead; kept in each person's own scope |

A **room** is a named conversation, the thing Slack calls a channel. "Channel" in this design always means how a
message travels.

Members are records, not a list field on the conversation, so each can carry its own role and rights.

Read positions are kept in each person's own scope (`uses.data` person scope), not in a shared dataset. They stay
private, and nobody needs a right to write someone else's position.

### Timeline

A direct is one conversation that lasts, shown as one timeline in time order.

- Chat and texts go in its main thread, which never ends. Each message shows
  its channel.
- Each call is its own thread with a start and an end. The timeline shows it as
  one entry at its start, with its length; opening it shows the transcript,
  whose lines are messages.
- Each email subject is its own thread. Its messages appear in the timeline
  under their subject, and opening one shows only that thread.

A thread loads its latest messages as a window (`query`, `pull-data`) and loads earlier ones on scroll, so a long
room does not load its whole history.

### Logic

The module `common.communication.stream` holds the behavior:

- A message updates its thread and conversation.
- Unread is worked out from the person's read position.
- A reply uses the address of the last inbound message unless the person
  picks another.
- Delivery moves from queued to sent, delivered and read, or to failed.
- A sender may edit or delete their own messages; an edit sets `editedAt`.

The logic needs to know who the person is: their party, to mark their own messages (`messageList`'s `own`), fill
`sender` and keep their read positions. App logic cannot read that today. It is G1 of
[stateui-hard-ip-gaps.md](stateui-hard-ip-gaps.md), and stage 1 needs it.

Chat needs no provider: statenet syncs the records. Typing and presence are `@share` values with the open thread
as the `by` path, so the people in the same thread see each other; they are never stored.

### Notifications

Someone who is not looking learns of a message by:
- an unread count for the app in Magnetic's shell, from the person's read positions;
- later, mail or push for a mention or a direct, by the person's preference (`identity.preferences`).

Both rest on G5 of [stateui-hard-ip-gaps.md](stateui-hard-ip-gaps.md).

### Providers

Email, texts, calls and speech are connection templates (records of `universal.connection.templates`) and library
logic modules, built through the MCP on the generic primitives of
[stateui-hard-ip-gaps.md](stateui-hard-ip-gaps.md#providers-are-templates) (owner, 2026-12-29). No provider is named in
code.

| Kind | Templates | How |
|---|---|---|
| Email | Gmail, JMAP | send: build the message (P5), call the send endpoint; receive: a push hook nudges a cursor sync (P4) |
| Texts | Twilio | send: an endpoint with a form body; receive and delivery reports: hooks checked by P1 |
| Calls | Twilio Voice | a hook answers with TwiML (P2); the recording is fetched as bytes (P3) |
| Speech to text | Deepgram | an endpoint posting the recording's bytes (P3) |
| Text to speech | ElevenLabs | an endpoint returning audio, stored and served at an expiring URL (P3) |

`ServerMail` stays the platform's own mail (invites, sign-in); it is not the email channel.

### Screen

A rail of conversations, the threads of a room or group, and the message stream with a composer. A direct opens on
its timeline, with no thread list. On a phone each pane is its own screen.

`messageList`, `message`, `composer` and `chatView` cover the stream. Missing: the conversation rail with an unread
count per item, the thread list, and a presence dot on `avatar`.

### Hard IP

None of its own: the models, the stream logic and the templates are StateUI. The platform pieces it rests on
(identity in logic, inbound events, cursor sync, notices) are general and are designed in
[stateui-hard-ip-gaps.md](stateui-hard-ip-gaps.md).

## Rules and Constraints

- Two people have one direct conversation, with one main thread.
- A direct has at most one live call. It runs beside the main thread, and
  hanging up ends the call's thread only.
- Rooms and groups may have many open threads.
- Provider names and ids live only in connection templates and in `delivery.providerId`.
- A new channel adds a connection template, not a model or a screen.
- Message bodies and addresses are never logged.
- Read positions stay in each person's own scope.

## Decisions

- One live direct call with a person at a time, and many over time
  (owner, 2026-12-29).
- A call can run while the chat stays open (owner, 2026-12-29).
- A direct is one timeline, with calls and email subjects as threads inside it
  (owner, 2026-12-29).
- Read state is per person and thread, not a flag on the message
  (owner, 2026-12-29).
- The models live under `common.communication` (owner, 2026-12-29).
- Chat is logic; "IM" is not a channel (owner, 2026-12-29).
- Outside channels are connection templates on generic primitives, not ports and adapters (owner, 2026-12-29:
  "Yes, replace them").
- Open channels are built first, before the statenet work (owner, 2026-12-29).

## MVP

Chat between geekshake members: the models, the stream logic, a theme and the
inbox. No outside channels.

Open channels come first (owner, 2026-12-29). The order after that is proposed:

1. **Open channels.** Rooms every geekshake member can read, with threads, unread counts, typing and presence,
   editing and deleting one's own messages, and the unread count in the shell. It needs G1 (who the person is). No
   directs or private groups.
2. **Honest senders.** `sender` stamped and the `add` right (built).
3. **Private conversations.** Directs and private groups as dataset families (built).
4. **Outside channels.** Email, then texts, then calls, through their connection templates.

## Later ideas

Discussed on 2026-12-29 and not placed in a stage:

- **Bots.** A bot, such as a build bot, is a member of a conversation and posts
  messages like a person. The library's party is a person or an organization,
  so a bot needs its own kind. The authority already records an agent as a change's actor.
- **Media.** `contentKind` covers media and calls as well as text: files,
  images and voicemail with its transcript.
- **Details panel.** A side panel that folds away, showing a conversation's
  members and where each can be reached.
- **Other chat products.** Slack, Matrix or Discord as connection templates,
  their messages arriving on the `chat` channel.
- **Endpoint checks.** A code sent through the address's connection confirms
  that the address belongs to the party before messages go to it.
- **Other apps on the same stream.** A CRM or a help desk binds the same models
  and `common.communication.stream`.
- **Mentions, reactions and search.** `@` a member to notify them; reactions as records; search through the `similar`
  procedure over `body` marked `embed`.
- **Mail and push notices** for mentions and directs (G5).

## Open

- **Private conversations.** Built as dataset families (G1): an app's `uses.data` names a family, a private dataset
  per conversation is opened at run time, and only the readers a shared binding lists read it.
- **Honest senders.** Built (G1): an `add` right adds records without the right to change others', and `sender` is a
  stamped field (`stamp: 'actor'`) the authority sets from `change.actor` through the person's party.
- **Retention.** Whether a room keeps every message forever, or a workspace sets how long.

## As built

The pieces this design rests on, built on 2026-12-29 ([stateui-hard-ip-gaps.md](stateui-hard-ip-gaps.md#as-built)):

- **Who the person is, honest senders, private conversations:** `$.runtime.me`, stamped fields, the `add` right and
  dataset families (G1).
- **Unread counts and notices:** app badges and notices in Your apps, mail and Web Push (G5).
- **Providers:** the gmail, jmap, twilio-sms, twilio-voice, deepgram and elevenlabs connection templates in owner 4,
  and the library module `common.communication.logic`: rules that send queued messages one at a time and record sent
  or failed, fetch a mailbox feed's new messages one at a time (`common.communication.mailChange`), and turn received
  mail and texts (`common.communication.textIn`) into messages (stateui-mcp `scripts/library/common.mjs`,
  `scripts/library/connectionTemplates.mjs`; tests `test/communicationLogic.test.ts`, statenet-server
  `src/connections/communication.test.ts`). The library's `message` gained `state` and `providerId`.
- **Screen:** the composed `conversationRail` (an unread count per item) and `threadList`, and the `chatInbox` screen
  pattern (stateui-mcp `scripts/library/composed/`, `scripts/library/screens/chatInbox.pattern.json`; test
  `test/patternCreate.test.ts`); `avatar` has `presence`, `badge` `hideZero`, and `messageList` a typing line
  (stateui-components).

Not built yet: the new models (`conversation`, `member`, `delivery`, `readPosition`), `common.communication.stream`
and the inbox app. They are StateUI, written through the MCP.
