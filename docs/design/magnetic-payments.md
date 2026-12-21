# Magnetic: paying for agent use

Status: built (see "As built"). Follows M8's "Not in M8": "Paying for more agent use after the $5."

Since 2026-12-20 no one gets agent use for free: a turn in a person's own app runs on what they bought or were given,
and a turn in an org's app on the org's monthly budget ([agent-use.md](agent-use.md)).

## The problem
- A turn in a person's own app needs agent use they have; nothing else would let them use the agent there.
- Everything else (apps, editing by hand, sharing, data) stays free. Only the agent costs money, and Magnetic already
  prices each request (`Budgets`, `agent_request`).

## What a person sees
- **Agent use** on Your apps opens `/settings/billing`:
  - what they have: what they added (bought or were given), what they used in their own apps, and what is left;
  - buttons to add agent use, one per amount the server offers (default $10, $25, $50);
  - their payments: date, amount, and refunds.
- Pressing an amount goes to the payment provider's hosted checkout page. Magnetic never sees a card.
- Coming back, the page says the payment is confirmed, or that it is being confirmed and shows in a moment.
- With none, or once it is used, the agent's refusal in their own app says so and points to Agent use.

## Decisions
- **Stripe Checkout**, hosted, in payment mode, called with `fetch` (no SDK): a session per purchase, and a signed
  webhook that says it was paid. Card data stays with Stripe.
- **Credit is in dollars of agent use, at the prices Magnetic already charges** (`MODEL_PRICES`): paying $10 adds $10.
  Stripe's fee comes out of the operator's side. A margin, if the operator wants one, is a later change of the
  price table, not of this.
- **A ledger, `agent_credit`:** one row per payment (`+dollars`) and one per payment's refunds (`-dollars`, the
  refunded total, updated in place). The checkout session id and the payment intent are unique, so a webhook
  delivered twice adds nothing.
- **The webhook is the only thing that adds credit.** The return to `/settings/billing?paid=<session>` only reads.
  The webhook checks Stripe's signature (`Stripe-Signature`, HMAC-SHA256 of `<t>.<body>`, five minutes' tolerance),
  that the currency is usd, and that the person exists.
- **Own use is held only by credit.** The daily limit and the server's monthly cap count and stop only turns in org
  apps; an org's own monthly budget applies to its workspace.
- **Refunds** (`charge.refunded`) take the refunded dollars off. A person whose refunds leave them below what they
  spent is simply refused until they buy more.
- **Configuration, environment only:** `EDGE_STRIPE_SECRET_KEY` and `EDGE_STRIPE_WEBHOOK_SECRET`. Without
  both, the page shows the balance and says buying is not available here. The amounts are a setting (Admin,
  Settings). The webhook's URL is `<origin>/billing/stripe`, with the events `checkout.session.completed`,
  `checkout.session.async_payment_succeeded` and `charge.refunded`.
- **Credit stays at cost** (decided 2026-11-16): each dollar paid buys a dollar of agent use at the model prices.

## Checks
- A purchase: the checkout session asks Stripe for the right amount, in usd, with the person's id; the signed webhook
  adds the credit once, however often it comes; a bad signature, an old timestamp, another currency or an unknown
  person adds nothing.
- A person with no credit is refused in their own app, then may start a turn once the payment lands.
- A refund takes the credit off.
- E2E against a stand-in Stripe (the test server's port + 3): the page, a purchase through the stand-in checkout page
  and its signed webhook, the balance after it, and a refund.

## As built
- `statenet/src/edge/billing/Stripe.ts`: the checkout session and the webhook's events, with the signature check
  (`signatureOf` makes one, for tests and the stand-in).
- `statenet-pg/src/edge/billing/Credits.ts` and `agent_credit` in `magnetic/migrations/0001_baseline.sql`: the ledger.
- `statenet-pg/src/edge/agent/Budgets.ts`: `spent()` has `credit` and `own`; `check(userId, workspaceId)` holds own
  turns to the credit.
- `magnetic/src/server/billingRoutes.ts`, `src/settings/BillingApp.ts` (the `magnetic-billing` app's data), `src/http/billingText.ts`: the page and the
  webhook. The page's `form-action` also allows Stripe's checkout origin, so its form can go on to Stripe.
- Options: `EDGE_STRIPE_SECRET_KEY`, `EDGE_STRIPE_WEBHOOK_SECRET`; the amounts are a setting.
- Not done: receipts and invoices beyond Stripe's own emails; taxes; a margin over the model prices; an org paying
  for its members. Turning it on in production needs the operator's Stripe account, its keys in the environment,
  and the webhook endpoint registered at Stripe.
