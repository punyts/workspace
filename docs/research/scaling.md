# Scaling between organization forms

Status: research (2026-12-12).

This note asks how business software moves a customer between sizes of organization, up and down, and what that means
for the profile and lens design in [business-blocks.md](../design/business-blocks.md) ("Profiles and scaling") and
[statenet-library.md](../design/statenet-library.md) ("Forms and profiles", the **Forms** line of each subject). It
covers ten product families, what they do on a downgrade, the accounting conversions that a lens has to carry, and the
same question for inventory, orders, HR, CRM and projects. Product claims come from vendor help pages, vendor-adjacent
comparisons and user forums; claims from forums or resellers, or that sources disagree on, are marked *(unverified)*.
Feature lists are summaries in our own words.

## Summary
- No product scales by changing one global "size". Every one scales by switching capabilities on per feature or per
  module: QuickBooks turns on classes, locations, multi-currency and inventory one at a time; Odoo installs apps;
  Business Central flips an Experience setting; ERPNext adds dimensions. A tier is a price bundle of those switches.
  Our form should be the default bundle, with the level held per subject.
- Inside one product, a move up is mostly field additions with defaults (a class, a location, a currency defaulting to
  the home currency, a fund defaulting to unrestricted). History is not retagged: ERPNext's dimensions leave old
  entries blank, Intacct puts all old records under the first entity.
- Moving between products (QuickBooks to NetSuite, Business One to S/4HANA, Gusto to ADP) is a cutover, not a
  conversion: opening balances and open items as of a date, with history summarised or left behind. Nobody restates
  history from cash to accrual or from single-entry to double-entry automatically.
- Several switches are one-way in every product: QuickBooks multi-currency, NetSuite OneWorld, Business Central's
  costing method once an item has moved. These are the switches that change how totals are computed.
- Downgrades split three ways: blocked until the customer removes the feature's data (QuickBooks classes and
  multi-currency), kept but locked or read-only (HubSpot custom objects, Xero foreign-currency accounts archived), or
  deleted after a grace period (HubSpot workflows after 90 days). Users complain most about unclear warnings and about
  losing access to data they made, not about losing the feature.
- Our current lenses map one record to one record and `remove` drops fields. The cash book to general ledger lens
  drops the category and the account, the only facts that say which ledger accounts an entry moves, and builds no
  lines. Moves that turn one record into several (a cash entry into a journal entry with two lines) need an operation
  or a planned move above the record lens, and "hide, never delete" needs the dropped fields kept somewhere.

## How products scale

**QuickBooks Online** (Simple Start, Essentials, Plus, Advanced; then Intuit Enterprise Suite or NetSuite)
- Users rise 1, 3, 5, 25. Essentials adds bills, time tracking and multi-currency; Plus adds inventory, classes,
  locations and projects; Advanced adds custom roles, more custom fields, workflow automation and a report builder.
- Classes and locations are two tags on every line: the small-business form of dimensions. Multi-currency adds a
  currency and rate to every transaction and an exchange gain or loss account, and fixes the home currency.
- Intuit Enterprise Suite, the step above Advanced, adds multiple entities with intercompany entries and automatic
  eliminations, and up to 20 dimensions *(unverified: vendor sell sheet and partner comparisons)*.
- Moving to NetSuite is a reimplementation. The usual scope is the chart of accounts, customers, vendors, items,
  opening balances at a cutover date, open invoices, bills and purchase orders, and optionally monthly summary journals
  for one to three years; open AR and AP are loaded against a suspense account *(consultant sources)*.

**Xero** (Ignite, Grow, Comprehensive, Ultimate in the 2024 to 2025 lineup; varies by country)
- Grow adds unlimited invoices and bills; multi-currency arrives at Grow or Comprehensive depending on country; projects
  and expenses arrive at Comprehensive or Ultimate. Plan contents differ by region *(sources disagree)*.
- Xero's model is single-entity; groups use separate organisations and a consolidation add-on.

**Odoo**
- Every capability is an app; within apps, options are settings (lots and serials, multi-step routes, analytic
  accounting). Switching on multi-company is a setting with a price change.
- Multi-company is one database: a record with an empty company field is shared by all companies; quotes, invoices and
  bills belong to one company. Products and contacts are shared by default. Inter-company rules generate the mirror
  sales order, purchase order or bill in the other company.
- Uninstalling an app is the downgrade, and whether its tables are dropped depends on version; forum answers conflict
  *(unverified)*. Leaving Enterprise for Community loses the Enterprise-only modules' data.

**ERPNext**
- Multi-company and accounting dimensions are built in and free; growth is configuration. Cost center is a built-in
  dimension and new dimensions add a field to every relevant transaction.
- Dimensions do not retag old transactions: filtering by a new dimension drops every entry made before it existed.
- The consolidated statement shows group companies side by side with a total; intercompany eliminations are manual
  journal entries.
- Serial and batch tracking cannot be switched on for an item that already has stock transactions; the documented
  workaround is a new item.

**Sage** (Sage 50, then Sage Intacct or Sage X3)
- Sage 50 is a desktop single-company ledger. Intacct is the finance-led cloud step: dimensions (department, location,
  project, customer, vendor, employee and custom ones), multi-entity with consolidation, ownership-based
  non-controlling interest in its advanced consolidation tier. X3 is the operations step: manufacturing, distribution,
  and multi-legislation across many countries *(reseller comparisons)*.
- Sage ships a Sage 50 data migration tool that turns a Sage 50 backup into Intacct import templates.
- Intacct's own single-entity to multi-entity upgrade is the clearest documented in-product move up: existing locations
  go under a new entity, every existing transaction is assigned to that entity and keeps its location, and every master
  record (customers, suppliers, accounts, items, projects, employees) is placed at the top level, shared.

**Microsoft** (Business Central, then Dynamics 365 Finance and Supply Chain)
- Business Central Essentials covers finance, sales, purchasing, inventory; Premium adds manufacturing and service
  management. The switch is a company-wide Experience setting that shows or hides fields and actions; it does not
  change the data.
- Business Central has two global and up to eight shortcut dimensions, as fixed slots on every entry. Finance has
  financial dimensions defined once and assigned per legal entity through account structures; Microsoft notes that a
  dimension cannot stand in for a legal entity where tax is concerned.
- An item's costing method cannot change after its first transaction; the documented route is a new item.

**SAP** (Business One, then S/4HANA)
- Business One is one company per database; group consolidation needs exports or an add-on. S/4HANA holds many company
  codes on one universal journal with group reporting *(vendor-adjacent sources)*.
- S/4HANA's migration cockpit loads open items (customer, vendor, G/L) and G/L balances against offset accounts that
  must net to zero. SAP published an accounting data transformation from Business One to S/4HANA Cloud in 2025; its
  scope is not confirmed here.

**Shopify** (Basic, Grow, Advanced, then Plus)
- Plus adds checkout customisation through Functions, a full B2B system (companies, catalogs, payment terms), and up to
  nine expansion stores under one organisation. Lower plans have B2B with a cap of three catalogs *(sources disagree
  on payment terms)*.
- Expansion stores do not share products, settings or inventory by default: a second store is a second dataset, not a
  dimension of the first.

**HubSpot** (Free, Starter, Professional, Enterprise per hub)
- Professional adds workflows, teams (up to 10) and more automation; Enterprise adds hierarchical teams (up to 300),
  custom objects, business units and field-level permissions *(tier of custom objects and field permissions varies
  between HubSpot pages)*.
- The data model stays contacts, companies, deals and tickets; growth adds objects and permissions around them.

**Gusto and ADP**
- Gusto's lower plan is single-state; multi-state payroll needs a higher plan *(competitor sources)*. ADP RUN serves
  small employers and ADP Workforce Now takes over around 50 employees, with broader HR (positions, performance,
  benefits administration) *(review sites)*.
- Changing provider mid-year means entering every earlier payroll of the year (or year-to-date totals per employee),
  because one W-2 per employee per year has to be correct and unemployment wage bases depend on wages already paid.

## Downgrades
| Product | Feature | What happens |
|---|---|---|
| QuickBooks Online | users | blocked until users are removed to the new limit |
| QuickBooks Online | classes, locations | help article: delete them first; staff reply: kept read-only *(conflict)* |
| QuickBooks Online | inventory | items must be made inactive; inventory tracking stops |
| QuickBooks Online | multi-currency | refused; it can never be turned off; the only exit is a full reset |
| QuickBooks Online | upgrade back | inventory, recurring templates and apps do not turn back on by themselves |
| Xero | multi-currency | foreign bank accounts archived, foreign reports lost *(third-party)* |
| Xero | foreign invoices | voiding one needs a month of the higher plan again *(ideas forum)* |
| Xero | projects | data reachable again only on a plan with projects; export first |
| HubSpot | workflows | turned off at once, deleted after 90 days |
| HubSpot | custom objects | records visible, not editable, no new associations |
| HubSpot | teams | users removed from teams |
| HubSpot | some content | social post data and redirects lost; export first |
| Shopify Plus | expansion stores | unlinked; each needs its own plan; ask support first *(forum)* |
| Odoo | an app | uninstall; whether its data is dropped depends on version *(conflict)* |
| Business Central | Premium to Essentials | not documented for existing manufacturing or service records *(unknown)* |

What users complain about, from forum threads *(anecdotal)*:
- Warnings that say "you may lose data" without saying which data; the vendor then explains it means features.
- Paid features disappearing at once instead of at the end of the paid period.
- Data made with a feature becoming unreachable, with no read-only view and no export.
- One-way switches discovered only at downgrade time (QuickBooks multi-currency) and the only exit being a reset.
- Re-enabling a feature not restoring its old state (QuickBooks inventory, HubSpot team membership).
- Vendors using data loss as a retention lever; Jotform's public position is never to delete on downgrade, only to
  lower limits.

The pattern that draws no complaints: data stays, it is visible read-only, the feature that makes it is off, and a
move back up restores it. The pattern that is accepted when explained: refusing a downgrade while the data would make
the smaller form's totals wrong (multi-currency).

## Conversions by subject
Kinds: *addition* (fields added with defaults), *structural* (one record becomes several, or the reverse),
*projection* (a move down shown as a view), *one-way* (no move back while the data uses it), *refused*.

### Accounting
| Move | Kind | Lens does | Owner answers |
|---|---|---|---|
| cash book to general ledger | structural | entry plus two lines | account map, opening balances |
| cash basis to accrual | recognition | adjusting entry at cutover | prepaids, accruals, restatement |
| single-entry to double-entry | structural | as cash book, plus opening entry | as cash book |
| general ledger to fund ledger | addition | fund, restriction per line | past restrictions, releases |
| general ledger to government | structural | funds, appropriations, encumbrances | budget, fund structure |
| one entity to many | addition, then one-way | entity on every record | locations as entities, ownership |
| one currency to many | addition, then one-way | currency and rate per record | home currency, revaluation |
| dimensions | addition | optional fields, history untagged | retagging (default: none) |
| calendar to fiscal or 4-4-5 | structural (periods) | new periods from a start date | year start, pattern, 53rd week |
| general ledger to cash book | projection | one-cash-line entries as cash entries | none |

- *Cash book to general ledger.* Each cash entry becomes a journal entry with two lines: the cash account, from
  `account`, and an income or expense account, from `category`, with debit and credit set by `direction`. A default
  category to account map can ship with the library's default chart. A cash book holds no receivables, payables,
  inventory, fixed assets, loans or equity, so their opening balances are questions.
- *Cash basis to accrual.* The models need not change if invoices and bills were already kept: an adjusting entry at
  the cutover date books open invoices as receivables, open bills as payables and customer prepayments as liabilities.
  Prepaid and accrued expenses held in no record are questions. Past periods are not restated by default. The tax side
  (in the US, Form 3115 and a section 481(a) adjustment spread over years) is outside the software.
- *General ledger to fund ledger.* The existing lens adds `restriction: unrestricted`; `fund` stays empty. Which past
  gifts were restricted is a fact, and booking a restricted gift as unrestricted misstates net assets (ASU 2016-14:
  with and without donor restrictions, with releases as reclassifications between them).
- *General ledger to government.* Governmental funds report on modified accrual beside full accrual government-wide;
  encumbrances record commitments when a purchase order is placed and reverse when the goods arrive; appropriations
  are budget entries. Open purchase orders can be encumbered automatically; the budget cannot be derived.
- *One entity to many.* Follow Intacct: existing records go to the first entity, master records (customers, vendors,
  accounts, items, employees) are shared at the top, locations keep their tags. Intercompany accounts and elimination
  entries follow. Consolidation (translation at closing and average rates, a cumulative translation adjustment,
  non-controlling interest) is a report across entities, not a conversion of records.
- *One currency to many.* Currency defaults to the home currency and rate to 1; an exchange gain or loss account is
  added. Once a foreign record exists the home currency is fixed and a move down is refused.
- *Fiscal calendars.* Closed periods stay as they were; a new calendar starts at a year boundary. 4-4-5 months are 4,
  4 and 5 weeks; a 52 to 53 week year adds a week every five or six years by a rule the owner picks (NRF: the year
  ends on the Saturday nearest 31 January).
- *General ledger to cash book.* An entry with exactly one cash line shows as one cash entry. Entries with no cash
  line (depreciation, accruals, transfers between non-cash accounts) have no cash book form: they stay hidden, and
  their totals still appear in reports.

Not convertible automatically: account mapping beyond a default, opening balances for anything but cash, past gift
restrictions, budgets, ownership shares, the fiscal calendar, and any restatement of closed periods.

### Inventory
| Move | Kind | Lens does | Owner answers |
|---|---|---|---|
| one quantity to facilities and bins | addition | place at the main facility and bin | the real split, by a count |
| no tracking to lots or serials | structural | quantity becomes lots or units | identifiers of stock on hand |
| costing method | one-way | nothing; new movements only | the method, once per item |
| periodic to perpetual | structural | movements from counts and purchases | opening count and value |
| facilities to one quantity | projection | show the sum | none |

- The existing `itemToEnterpriseItem` lens adds `bin: main`; it is the right shape for an addition.
- Lots and serials: ERPNext refuses once an item has stock transactions and Unleashed refuses while open
  transactions exist; Odoo assigns numbers through an inventory adjustment. Our move should ask for identifiers or
  record an explicit "untracked opening lot", after open orders close.
- Costing: Business Central refuses after the first transaction; Odoo applies the new method to new moves only.

### Orders
| Move | Kind | Lens does | Owner answers |
|---|---|---|---|
| paid at checkout to approvals | addition | approval status, existing approved | limits and approvers |
| to back orders and partial shipments | structural | one shipment item per order item | none for closed orders |
| one store to several | dataset split | a channel or a second dataset | products and prices per store |
| partial shipments to paid at checkout | projection | closed orders project | open back orders |

- The existing `orderItemToShipmentItem` lens removes `order` and `product`; a shipment item without its product
  loses what shipped unless the shipment model names it elsewhere.
- An order with open back orders has no small form: it is read-only in the smaller form, or the move waits.
- Shopify expansion stores share no products, settings or inventory by default: a second store is a second dataset.

### HR and payroll
| Move | Kind | Lens does | Owner answers |
|---|---|---|---|
| contractors to employees | needs answers | nothing automatically | each worker's classification |
| employees to positions and grades | structural | one position per employee | grades, reporting lines |
| one state to several | addition | work location, tax jurisdiction | each employee's states |
| payroll provider mid-year | import | earlier payrolls or year-to-date totals | earlier provider's reports |
| employees to contractors | refused | none | none; shown read-only |

- Worker classification is a legal determination; a default is a claim.
- A mid-year switch needs every earlier payroll of the year because one W-2 per employee per year must be right and
  unemployment wage bases depend on wages already paid (Gusto's setup guide).

### CRM
| Move | Kind | Lens does | Owner answers |
|---|---|---|---|
| contacts to accounts and contacts | structural | company name becomes an organization | duplicates to merge |
| to territories and teams | addition | territory and team, empty | rules and membership |
| lead to customer | structural | customer role from the conversion date | none |
| teams and territories down | projection | hidden | none |

- The existing `leadToCustomer` lens removes `email`, `source` and `score` and sets `fromDate` to a fixed 2026-01-01;
  the date should be the conversion date and the removed fields kept.
- HubSpot removes users from teams on a downgrade, so team membership cannot be restored; hiding avoids that.

### Projects
| Move | Kind | Lens does | Owner answers |
|---|---|---|---|
| task list to project with tasks | structural | list becomes project, items tasks | none |
| projects to portfolios | addition | one default portfolio | the real portfolios |
| time entries to billable time | addition | rate, billable false | rates |
| portfolios down | projection | hidden | none |

## Recommendations for our design

**1. Keep the form, hold the level per subject.** Every product scales by feature, and real owners are uneven: a
sole proprietor brewing beer needs lots and serials, a household may need multi-currency. The profile's form should
pick a default level for each subject, and the profile should hold the level each subject is at
(`accounting: generalLedger`, `inventory: lots`). A move is then per subject. Dependencies are declared between
levels (accrual posting from invoices needs `generalLedger`; fund lines need `generalLedger`), and a move of one
subject that a dependency needs moves it too or is refused with the reason. Forms are a graph, not a ladder (nonProfit,
government and household are siblings of smallBusiness), so "two steps away goes through the one between" should read
"along the lens path".

**2. Sort every move into one of four kinds, and write the kind on the lens.**
- *Field addition*: add with a default, optional in the larger model. Fund and restriction, currency and rate,
  dimensions, entity, approval status, facility and bin, territory, portfolio. The current lens operations suffice.
- *Structural*: one record becomes several, or several become one. A cash entry becomes a journal entry with two
  lines; a quantity becomes lots; an employee becomes a position and its filling; a contact becomes an organization,
  an account and a person. The record lens cannot express this: it returns one record. It needs either a `spread`
  operation that writes child records into another dataset with keys derived from the source key (never integer-like),
  or a move part above lenses that runs a lens per target dataset and links the results.
- *Needs answers*: the facts listed in each table above (account map, opening balances, restrictions, fiscal calendar,
  home currency, lot numbers, worker classification). A move of this kind is a setup step with questions, through the
  same `ui_setup` path as a business's setup, and it does not run until they are answered or explicitly defaulted.
- *One-way*: switches that change how totals are computed once data uses them (multi-currency with foreign records,
  multiple entities with intercompany entries, a costing method after movements). Moving down across one is refused
  while such records exist, with the records named, as QuickBooks does for multi-currency; it is never hidden.

**3. Make "hide, never delete" concrete.** A move up writes the larger form's records and keeps the smaller form's
fields that the larger model has no place for (today `remove` drops them: the cash book lens loses `category`,
`account`, `currency` and `receipt`; the order item to shipment item lens loses `product`). A move down should not
write at all: it should be a read projection of the larger record, so nothing is lost and a move back up is a no-op.
That gives four rules:
- A record keeps the richest form it has reached; the smaller form is a view over it.
- A record whose larger form has no faithful small form (an entry with three lines, an order with open back orders,
  an employee) is shown read-only in the smaller form, never edited through it.
- Validation checks the active form's model only; hidden fields are not required while hidden. On a move back up,
  records edited while down are revalidated against the larger model and listed for review, not rejected.
- Hiding may collapse detail but must never change a total. A dimension hidden collapses into its totals; a fund
  hidden still counts in net assets; an entry with no cash line still counts in the ledger's totals and appears in
  the cash book's reports as one line of other entries. Where a total cannot be preserved, the move is one-way
  (rule 2).

**4. Date the conversions that change recognition.** Products move across a cutover date: opening balances and open
items at a date, history left as it was. Our records stay in one store, so history can be kept, but cash to accrual,
a new fiscal calendar and a new costing method should apply from a cutover date chosen by the owner, with an opening
or adjusting entry on that date and closed periods untouched. Restating past periods is a separate, explicit action.

**5. Default nothing that is a claim.** A default is fine where it is neutral (currency equals home currency, entity
equals the first entity, untagged dimension). It is wrong where it asserts a fact: `restriction: unrestricted` on past
gifts, a worker as an employee, `leadToCustomer`'s fixed `fromDate` of 2026-01-01 instead of the conversion date. Those
should be questions, or the default should be marked as assumed and listed in the move's report.

**6. Show the move before it runs.** Every move should produce a plan an owner or agent can read: records changed per
dataset, questions open, records that become read-only, one-way switches crossed. This answers the most common
downgrade complaint (vague warnings) and fits the existing test-run scratch copies: run the move on a copy, show the
reports before and after, and require the totals to match.

**7. Keep the library's sample data and tests per level.** Each subject level should have sample records and a `test`
part that moves them up and back down and checks that the round trip returns the same records and the same report
totals. This catches lenses that drop fields today.

## Sources
- QuickBooks, downgrade requirements:
  <https://quickbooks.intuit.com/learn-support/en-us/manage-users/downgrade-your-quickbooks-online-plan/00/186073>
- QuickBooks, data on downgrade (staff reply):
  <https://quickbooks.intuit.com/learn-support/en-ca/quickbooks-news/if-we-downgrade-our-plan-do-we-lose-any-information-are/00/1138230>
- QuickBooks, multi-currency cannot be turned off:
  <https://quickbooks.intuit.com/learn-support/en-ca/help-article/multicurrency/multi-currency-faq/L5qLwQZwV_CA_en_CA>
- QuickBooks plans: <https://quickbooks.intuit.com/pricing/>, <https://fitsmallbusiness.com/quickbooks-online-comparison/>
- Intuit Enterprise Suite vs Advanced:
  <https://digitalasset.intuit.com/render/content/dam/intuit/accountant-channel/en_us/ies-content-ies-vs-qboav-sell-sheet.pdf>,
  <https://www.fourlane.com/intuit-enterprise-suite-vs-quickbooks-online-advanced/>
- QuickBooks to NetSuite migration: <https://www.slash.com/blog/quickbooks-to-netsuite>,
  <https://anchorgroup.tech/qbo-to-netsuite-data-migration-course>
- NetSuite OneWorld upgrade is one-way:
  <https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_N266701.html>
- Xero plans: <https://www.xero.com/uk/campaign/new-plans/>, <https://www.xero.com/au/campaign/new-plans-ab>
- Xero multi-currency on downgrade: <https://octurasolutions.com/erp-faq/does-xero-support-multiple-currencies>,
  <https://productideas.xero.com/forums/967115-invoices-quotes/suggestions/51838221-multi-currency>
- Odoo multi-company: <https://www.odoo.com/documentation/17.0/applications/general/companies/multi_company.html>
- Odoo lots and serials:
  <https://www.odoo.com/documentation/17.0/applications/inventory_and_mrp/inventory/product_management/product_tracking/lots.html>
- Odoo uninstall and Enterprise to Community (forums):
  <https://www.odoo.com/forum/help-1/uninstall-a-module-without-losing-info-in-the-db-63598>,
  <https://www.odoo.com/forum/help-1/odoo-enterprise-to-community-migration-248454>
- Odoo costing method change (forum):
  <https://www.odoo.com/forum/help-1/guidance-on-changing-inventory-costing-method-from-fifo-to-average-285161>
- ERPNext accounting dimensions: <https://docs.frappe.io/erpnext/accounting-dimensions>
- ERPNext consolidated statements: <https://docs.frappe.io/erpnext/consolidated-financial-statements>
- ERPNext serial and batch after transactions:
  <https://docs.frappe.io/erpnext/not-able-to-select-has-serial-no-batch-option-in-item-list>
- Sage Intacct single-entity to multi-entity upgrade:
  <https://www.intacct.com/ia/docs/en_GB/help_action/Company/Multi-Entity_upgrade/overview-about-the-upgrade.htm>
- Sage 50 to Intacct: <https://www.intacct.com/ia/docs/en_GB/help_action/Intacct_basics/New_to_Support/sup-migrated-from-sage-50.htm>
- Sage Intacct consolidation options:
  <https://www-p504.intacct.com/ia/docs/en_US/help_action/Consolidations/comparison-consolidation-options.htm>
- Sage Intacct vs X3: <https://alphalogix.co.uk/accounts-software/sage-x3/sage-x3-vs-sage-intacct>
- Business Central Experience setting: <https://learn.microsoft.com/en-us/dynamics365/business-central/ui-experiences>
- Business Central dimensions: <https://learn.microsoft.com/en-us/dynamics365/business-central/finance-dimensions>
- Business Central costing method change:
  <https://learn.microsoft.com/dynamics365/business-central/design-details-changing-costing-methods>
- Dynamics 365 Finance dimensions:
  <https://learn.microsoft.com/en-us/dynamics365/finance/general-ledger/financial-dimensions>
- Dynamics 365 consolidation and translation:
  <https://learn.microsoft.com/en-us/dynamics365/finance/general-ledger/financial-consolidations-currency-translation>
- SAP Business One vs S/4HANA: <https://leverx.com/en-us/blog/sap-business-one-to-s4hana-migration>,
  <https://www.seidor.com/en-ie/blog/sap-s4hana-vs-sap-business-one-choosing-right-platform-growth>
- S/4HANA migration objects:
  <https://help.sap.com/doc/69dd0f1ef0034261ab6e617e0b2beb21/1909.000/en-US/MigrationObjects_OP_EN.pdf>
- Shopify Plus vs Advanced: <https://www.shopify.com/au/enterprise/blog/shopify-plus-vs-shopify-advanced>
- Shopify Plus downgrade:
  <https://help.shopify.com/en/manual/your-account/manage-orgs-and-stores/manage-pricing-plan/renew-downgrade-plus-plan>,
  <https://community.shopify.com/t/what-happens-to-expansion-stores-once-we-migrate-from-shopify-plus-to-basic-shopify-plan/281656>
- HubSpot downgrade: <https://knowledge.hubspot.com/account/downgrade-a-paid-subscription>
- HubSpot tiers: <https://www.hubspot.com/pricing/smart-crm>,
  <https://blog.hubspot.com/customers/introducing-the-new-sales-hub-enterprise>
- Gusto vs ADP: <https://www.adp.com/compare/adp-vs-gusto>, <https://technologyadvice.com/blog/human-resources/gusto-vs-adp/>
- Gusto, previous payrolls on a mid-year switch:
  <https://support.gusto.com/article/100759043100000/enter-previous-payrolls-during-account-setup-for-admins>
- Cash to accrual: <https://www.patriotsoftware.com/?p=46592>, <https://www.irs.gov/instructions/i3115>
- Nonprofit net asset classes (ASU 2016-14):
  <https://www.cpajournal.com/2017/04/24/implementing-asu-2016-14-presentation-not-profit-financial-statements/>
- Government budgetary accounting and modified accrual:
  <https://osc.ny.gov/state-agencies/gfo/chapter-xvi/xvi3d-basis-accountingmeasurement-focus>,
  <https://nces.ed.gov/pubs2009/fin_acct/chapter4.asp>
- 4-4-5 and 52-53 week years: <https://en.wikipedia.org/wiki/4%E2%80%934%E2%80%935_calendar>,
  <https://nrf.com/resources/4-5-4-calendar>
- Downgrade complaints: <https://www.jotform.com/blog/saas-vendors-holding-data-hostage/>,
  <https://help.zoho.com/portal/de/community/topic/downgraded-subscription>,
  <https://quickbooks.intuit.com/learn-support/en-uk/account-management/downgrading-a-plan-warning-says-i-will-lose-data/00/1604032>
- Repository: `statenet/seed/4/lens/business.accounting.cashEntryToJournalEntry.json`,
  `business.accounting.journalLineToFundLine.json`, `business.inventory.itemToEnterpriseItem.json`,
  `business.order.orderItemToShipmentItem.json`, `business.customerRelationship.leadToCustomer.json`;
  `stateui-app/src/core/models/lens.ts` (operations rename, move, add, remove, wrap, unwrap, convert, compute).
