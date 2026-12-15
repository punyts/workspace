# Data visualization in business apps: charts, KPIs and tables

Status: research (2026-12-14).

This note gathers the practice for showing numbers in business apps: choosing a chart by the question it answers,
deciding when a number or a table beats a chart, KPI tiles, axes, labels, colour, annotation, time, small multiples,
dashboards, data tables and the accessibility of all of them. It draws on Edward Tufte's and Stephen Few's books, the
Datawrapper Academy, the Financial Times Visual Vocabulary, IBM Carbon's data visualization guidance, Material 3,
Fluent 2, Apple's Human Interface Guidelines on charts, GOV.UK's guidance on tables and charts, the Nielsen Norman Group
and WCAG 2.2. Everything is written in our own words; sources are cited by name only. Claims marked *(unverified)* were
not confirmed against a current page. Each section ends with how to apply it in StateUI, using the `chart`, `stat`,
`sparkline`, `table`, `sheet` and `meter` components and the composed `universal.composed.kpiTile` and
`universal.composed.dashboardGrid`.

## Summary

| Rule | In short |
|---|---|
| Start from the question | Name the question first; the question picks the chart, not the data shape |
| Trend over time | Line chart; bars only for few, discrete periods |
| Comparison | Bar chart, sorted by value, horizontal when labels are long |
| Part of a whole | Stacked bar or a single 100% bar; a donut only for 2 to 5 parts |
| Distribution | Histogram or box plot, not an average alone |
| Relationship | Scatter plot, one point per record |
| Geography | Map only when place matters; otherwise a sorted bar |
| One or two numbers | Show the number, not a chart |
| Exact lookup | Use a table, not a chart |
| KPI tile | Value, unit, comparison, period, optional sparkline |
| Bars start at zero | Lines may zoom; bars and areas may not |
| Label directly | Labels on the marks beat a legend |
| One highlight colour | Grey for context, one colour for the point |
| Colour scales | Categorical up to about 8; sequential for amounts; diverging around a midpoint |
| Annotate | Say what the chart shows in the title and mark events on it |
| Dashboards | A few questions, most important top-left, same time range everywhere |
| Tables | Numbers right, text left, tabular numerals, sticky header, totals row |
| Accessibility | A text summary, a data table, never colour alone, keyboard to the marks |

## Choosing a chart by question

### Start every chart from the question it answers
A chart is chosen by the question the reader brings, not by the shape of the data. Write the question in plain words
before choosing: "Are sales growing?", "Which region sold most?", "What share of tickets is overdue?", "How are order
values spread?", "Does discount size relate to order size?", "Where are our customers?". Each question maps to a family:
change over time, comparison or ranking, part of a whole, distribution, relationship, and geography. The Financial Times
Visual Vocabulary and the Datawrapper Academy both organise their chart catalogues this way. A chart that answers no
stated question is decoration and should be removed. When one screen must answer two questions, use two charts rather
than one chart with two encodings. Put the question, or better its answer, in the chart title.

In StateUI: write the answer as the chart's `_title` and the question or method as `_description`.

### Line charts show a trend over time
A line chart is the default for change over time with many points: daily revenue, weekly active users, monthly
headcount. The line connects values so the eye reads slope and direction. Use one line per series and keep to about
four or five lines before the chart becomes spaghetti; beyond that, use small multiples or highlight one line and grey
the rest. Time runs left to right with even spacing; a gap in the data should show as a gap, not as a straight line
across missing months. A line chart may start its value axis above zero when the variation is the point, because the
reader judges slope, not length. Use an area chart only when the filled amount itself matters, and then start at zero.
Use bars instead of a line when there are few discrete periods (four quarters) or when each period is a total.

In StateUI: `chart` with `type: "line"`, `x` naming the date field and `xFormat: "date"`; `type: "area"` for filled.

### Bar charts compare categories and should be sorted
A bar chart compares values across categories: revenue by region, tickets by agent, cost by department. The reader
compares the lengths of bars, which people judge accurately. Sort the bars by value, largest first, unless the
categories have their own order (age bands, sizes, weekdays, pipeline stages), in which case keep that order. Use
horizontal bars when category labels are long or there are more than about seven categories: the labels then read
left to right without rotation. Never rotate labels to 45 or 90 degrees; switch to horizontal bars instead. Keep the
gap between bars at roughly half a bar width. Grouped bars compare two or three series per category; beyond three
the groups become hard to read, so use small multiples. A ranked list of more than about 15 to 20 items often reads
better as a table with an inline bar.

In StateUI: `chart` with `type: "bar"`, `sortBy` naming the value field and `sortDir: "desc"`.

### Part-of-whole charts: stacked bars before donuts
Part-of-whole charts show how a total divides: revenue by product line, budget by department, tickets by status. A
single 100% stacked bar or a stacked bar per period shows shares clearly and compares across periods. A donut or pie
is acceptable only for two to five parts whose shares differ visibly, and only when the reader needs "about a quarter"
rather than exact comparison, because people judge angles and areas less accurately than lengths. Put the total in the
donut's centre and label each slice with its share. Never use a donut for more than five parts, for parts that do not
add up to a meaningful whole, or to compare shares across several donuts; use a stacked or grouped bar. Order the
parts by size, or by their natural order, and keep the same order in every chart of the screen.

In StateUI: `chart` with `stacked: true` on a bar chart; `type: "donut"` draws the first series as slices with the
total in the centre.

### Histograms and box plots show a distribution
A distribution chart shows how values spread: order values, delivery times, ticket ages, salaries. An average alone
hides skew and outliers; a histogram shows the shape. Bins should be equal width and labelled with their ranges; try
between 5 and 20 bins and choose the count that shows the shape without noise. A box plot compares distributions across
groups compactly but needs a short explanation for readers who have not met one. For service levels, a percentile view
(median, 90th, 99th) states the distribution in numbers that people act on. A strip or dot plot works for small sets
where each value matters. Stephen Few recommends showing distributions whenever a decision depends on the spread, not
just the centre.

In StateUI: compute the bins in logic (a compute that counts records per range) and draw a `chart` with `type: "bar"`
over the bin records, keeping their order (no `sortBy`).

### Scatter plots show a relationship
A scatter plot shows whether two measures move together: discount against order size, price against units sold, time
to first response against satisfaction. Each record is one point; the reader looks for direction, clusters and
outliers. Put the measure you think drives the other on the x axis. Label notable outliers directly rather than
expecting hover. With more than a few hundred points, overlapping marks hide density: use smaller, partly transparent
points, or a heatmap of binned counts. Do not draw a trend line unless the relationship has been checked; a line
implies a model. A scatter plot answers "is there a relationship" and invites "which records are odd", so make points
pressable to open the record.

In StateUI: `chart` with `type: "scatter"`, `xMin` and `xMax` to fix the x range, `interactive: true` to raise `press`
with the record key; `type: "heatmap"` for dense data.

### Maps only when location is the point
A map is the right display when the question depends on place: where are the delivery stops, which stores are near
this customer, where are the outages. When the question is "which region sold most", a sorted bar chart answers it more
accurately, because large regions dominate a filled map whatever their values. Filled (choropleth) maps should show
rates or shares, not raw totals, or they become population maps. Point maps with markers suit operational apps:
dispatch, field service, store finders. Pair a map with a list of the same records so a person can scan by name and
use the keyboard. Keep markers few or clustered.

In StateUI: `map` draws a street map with markers whose centre and zoom are state; place a `list` or `table` of the
same records beside it.

### Other chart types and when they fit
Several chart types answer narrower questions. A heatmap shows a value across two categorical dimensions, such as
tickets by weekday and hour; use a sequential colour scale and label the scale. A radar chart compares a few items across
five to eight measures, but readers misjudge its areas; a grouped bar or a table is usually clearer. A waterfall shows how
a starting value becomes an ending value through additions and subtractions, such as a profit bridge. A funnel shows
drop-off through ordered stages, and a sorted bar of stage counts with conversion percentages says the same thing more
precisely. A Gantt chart shows tasks on a time axis. A bullet chart (Stephen Few's design) shows a value against a
target and qualitative bands in a small space and is a good replacement for gauges. Avoid 3D charts, gauges that waste
space, and dual-axis charts whose two scales invite false comparisons.

In StateUI: `chart` covers bar, line, area, donut, scatter, radar and heatmap; `meter` shows a value in good, warning
and danger ranges; `universal.composed.ganttChart` lays out tasks on a time axis.

## When not to chart

### Show one number as a number, not as a chart
A single value or two values to compare read best as text. A pie of two slices, a gauge for one percentage, or a bar
chart of "this month against last month" adds ink and no insight. Write "Revenue 412,000 EUR, up 8% on November"
instead. Tufte's data-ink idea applies: every mark should carry data, and a chart for one number carries mostly frame.
Numbers also scale to phones and screen readers without loss. Use a chart once there are enough values for a pattern
(a trend, a ranking, a spread), roughly five or more.

In StateUI: `stat` shows a headline number with a label, a unit, a signed change and a trend arrow.

### Use a table when people look up exact values
A table is better than a chart when the reader needs exact values, looks up one item, compares values across several
measures at once, or will copy the numbers elsewhere. Price lists, account balances, stock levels, invoice lines and
timesheets are tables. A chart answers "what is the shape"; a table answers "what is the value for X". Many screens
need both: a chart for the pattern and a table below it for the details, driven by the same filters. GOV.UK's guidance
prefers tables for data people will act on, and recommends a chart only when it makes a pattern clearer than the table
does. A table with an inline bar or sparkline per row combines lookup with a quick visual comparison.

In StateUI: `table` over the same records as the `chart`, with the same filters linked to both.

## KPI tiles

### A KPI tile shows value, unit, comparison and period
A KPI tile (a key figure on an overview) needs five parts to be read without guessing: a label naming the measure, the
value with its unit, a comparison (against the previous period, the same period last year, or a target), the period it
covers, and optionally a small trend. "Open tickets 128" alone leaves the reader asking whether 128 is good. "Open
tickets 128, down 14 from last week" answers it. State the period on the tile or once for the whole row ("Last 30
days"). Round to the precision people act on: 412k EUR, not 412,318.27 EUR, on an overview; the exact figure belongs in
the detail. Keep the label short and specific ("Revenue, net" rather than "Revenue" when both exist).

In StateUI: `universal.composed.kpiTile` holds a label, the value with its trend and change, a target line and a
sparkline; `stat` takes `value`, `delta`, `trend`, `_unit`, `format` and `fractionDigits`.

### KPI change colour depends on whether up is good
The colour of a KPI change shows whether it is good or bad, not whether it went up or down. Revenue up is good; costs,
churn, overdue invoices and response times up are bad. Colour the change, not the whole tile, and pair the colour with an
arrow and a sign (+8%, -3%) so the meaning does not depend on colour. Use green and red sparingly: when every tile is
coloured, nothing stands out. A neutral colour for small, insignificant changes avoids alarm over noise; decide a
threshold (for example under 1%) below which the change is shown neutral. Never use the danger colour for a merely
lower number that is not a problem.

In StateUI: `stat` colours only the change through `tone`; choose `success` or `danger` from a rule that knows the
direction of good, and pair it with `trend`.

### Sparklines give a KPI its recent history
A sparkline is a small, word-sized line with no axes that shows the recent shape of a measure, a form Tufte named. It
answers "is this number typical or unusual" beside a KPI value or in a table row. Keep the same time window for every
sparkline on a screen and say what it is ("last 12 weeks"). A sparkline has no scale, so it shows shape only; never ask
the reader to read values from it. Mark the last point, and optionally the minimum and maximum. When sparklines in a
table share a scale they compare magnitudes; when each has its own scale they compare shapes only, and the screen should
make that clear.

In StateUI: `sparkline` draws a line, area or bars from a list of numbers with no axes, for a stat or a table cell.

### KPI targets and thresholds
A KPI target turns a number into a status. Show the target as a line or a marker against the value, or as "92% of
target", rather than only colouring the tile. Thresholds (good, warning, danger) must be set by the business, not
invented by the designer, and should be visible on hover or in a tooltip so people can see why a figure is amber. A
bullet chart or a meter shows value, target and bands in one bar. Avoid speedometer gauges: they use a large area to show
one number and their arc is hard to read precisely. Keep the number of KPIs per overview to the ones someone acts on;
four to six tiles in a row is common, and more than about eight dilutes attention *(unverified)*.

In StateUI: `meter` colours a bar by its good, warning or danger range; `universal.composed.kpiTile` has a target line.

## Axes, scales and labels

### Bar charts start at zero
A bar's length encodes its value, so a bar chart's value axis must start at zero. A bar axis starting at 90 makes a 2%
difference look like a doubling; this is the most common way charts mislead. Area charts and stacked charts follow the
same rule. Line charts and dot plots encode position, not length, so their axis may start near the data when the
variation matters, but the axis should then be labelled clearly and the start not hidden. Do not use broken axes on
bars. When values span several orders of magnitude, a log scale on a line or scatter is legitimate if it is labelled as
log. Keep the same scale across charts the reader will compare side by side.

In StateUI: the `chart` value axis takes `min` and `max`; set `min: 0` on bar and area charts whenever the data could
pull the axis above zero.

### Axis ticks, gridlines and number formats
Axis ticks should fall on round numbers (0, 50, 100 or 0, 250k, 500k) and there should be few of them, about four to
six. Gridlines are light and horizontal on vertical bar and line charts; vertical gridlines are rarely needed. Format
numbers on axes the way people say them: 1.2M, 250k, 30%, and dates as "Jan", "Feb" or "W12" rather than full
timestamps. Put the unit once in the axis title or the chart title rather than on every tick. Show the currency symbol
on the axis or in the title. Use the locale's number and date formats; a German reader expects 1.234,5. Fix the number
of decimals per chart so values align and do not jitter as data changes.

In StateUI: `chart` takes `format` (number, percent, currency, duration), `currency` and `fractionDigits`, and
formats in the app's locale; `xFormat` formats dates on the category axis.

### Label the marks directly instead of using a legend
Direct labels put the series name at the end of its line or the value on its bar, so the reader does not look back and
forth between a legend and the plot. Datawrapper Academy and Tufte both recommend labelling directly whenever space
allows. A legend is acceptable for more than three or four series in a small space, or for a colour scale. When a legend
is used, order its entries the same way the series appear in the chart (top to bottom matching the lines' end positions,
or the stack order). Label values on bars when there are few bars and exact values matter; drop the value axis then,
since it repeats the labels. Do not label every point of a dense line.

In StateUI: `chart` takes `legend: "bottom" | "end" | "none"`; pressing an entry hides that series (`hiddenSeries`).

### Order categories by value or by their natural order
The order of categories carries meaning. Sort by value when the reader ranks ("which is biggest"), alphabetically only
when the list is long and people look up a known name, and in natural order when the categories have one: months,
weekdays, size bands, pipeline stages, severity levels. Keep an "Other" or "Unknown" category last regardless of its
size. Use the same order for the same categories across every chart and table on a screen, so a region keeps its place
and colour everywhere. In stacked bars, put the most important or largest part next to the baseline, where it is
easiest to compare.

In StateUI: `chart` sorts by `sortBy` and `sortDir`; with no `sortBy` it keeps the records' own order, which suits
natural orders.

## Colour in charts

### Use one highlight colour and grey for context
Colour in a chart should point at what matters. The strongest pattern is one highlight colour for the series, bar or
period the reader should look at, with every other mark in a neutral grey. "Our store against the other 40" reads
instantly with one coloured line among grey lines. Using a different colour for every bar of a single series adds
nothing and suggests the bars are different kinds of thing. Reserve colour for meaning: a series, a category, a status
or a highlight. Keep colours consistent across a screen: if "Online" is blue in one chart it is blue in all of them.
Datawrapper Academy and IBM Carbon both advise starting in grey and adding colour only where it answers the question.

In StateUI: a theme's `color.accent` serves as the highlight and `color.neutral` as context; components take a colour
family by `tone` or by `category`.

### Categorical colour palettes and their limit
A categorical palette tells unordered categories apart: product lines, regions, channels. People can reliably tell
apart about six to eight hues at once; beyond that, colours repeat or become too similar. With more categories, group
the small ones into "Other", use small multiples, or switch to a table. Categorical colours should differ in lightness as
well as hue so they survive greyscale printing and colour vision deficiency. Never reuse a status colour (red, green) as
a category colour, since readers will read it as good or bad. Assign colours to categories by a fixed map, not by the
order they happen to appear, so a category keeps its colour when filters change.

In StateUI: the theme has eight categorical colours, `color.data.categorical.1` to `8`, each checked at 3:1 against
the surface; `chart` paints series in key order, and record components map values to categories with `categoryField`
and `categories` (guide topic `colours`).

### Sequential and diverging colour scales
A sequential scale runs from light to dark in one hue (or a few close hues) and shows amounts: sales per region on a
map, counts in a heatmap. Lightness carries the order, so the darkest is the most. A diverging scale runs from one hue
through a neutral midpoint to another and shows deviation from a meaningful centre: profit and loss, change against
target, above and below average. Use a diverging scale only when the midpoint means something (zero, target, average)
and say what it is. Avoid rainbow scales: their hues have no order and they create false boundaries. Always show the
scale's key with its end values. Keep five to seven steps for classed scales; continuous scales suit heatmaps.

In StateUI: the theme holds `color.data.sequential` and `color.data.diverging` scales of seven steps each beside the
categorical colours.

### Status colours are for status only
Status (meaning) colours, red for danger, amber for warning, green for success and blue for information, carry fixed
meanings in business apps. Use them in charts only for status: overdue against on time, over budget against within
budget, a target missed. Using red for a product line or green for a region teaches readers the wrong thing and makes
real alerts weaker. Red and green together are the pair most often confused by people with colour vision deficiency, so
status must also show by icon, label, position or pattern. When a chart has both categories and status, keep categories
in the categorical palette and show status by a marker or label.

In StateUI: guide topic `colours` says never use a meaning colour (`danger`, `warning`, `success`, `info`) for anything
but its status.

## Annotation, time and small multiples

### Annotate charts with titles that state the finding
An annotated chart tells the reader what to see. Use a title that states the finding ("Support backlog halved since the
March hire") with a subtitle that states what is measured, the unit and the period ("Open tickets at week end, 2026").
Mark events on the chart where they explain a change: a price rise, a launch, an outage, a policy change. Add a target or
average line when the comparison matters, labelled on the line. Note the source and any caveat (provisional figures,
changed definitions) under the chart. Annotations should be few; two or three per chart is plenty. The Financial Times
and Datawrapper Academy treat the title-as-finding as the single most effective improvement to a business chart.

In StateUI: `_title` and `_description` label and describe the chart's group; a `text` under the chart holds the
source and caveats.

### Time ranges and granularity
Time range and granularity should match the decision. An operations screen looks at today by the hour; a sales review
looks at quarters by the week or month; a board pack looks at years by the month. Offer a small set of preset ranges
(last 7 days, last 30 days, this quarter, this year, custom) and remember the last choice. Choose the granularity from
the range: hourly up to two days, daily up to about three months, weekly up to a year, monthly beyond *(unverified as a
standard; common practice)*. Mark incomplete periods (the current week or month) so a partial bar does not look like a
drop. Compare like with like: a month against the same month last year handles seasonality better than against the
month before. State the time zone when it matters.

In StateUI: a `segmented` control or a `dateRangeField` sets the range in state, and a compute aggregates the records
the `chart` and `table` draw.

### Small multiples instead of one crowded chart
Small multiples are a grid of small charts with the same axes and scales, one per category, a form Tufte championed.
They replace a spaghetti line chart of ten regions or a stacked bar of twelve parts: each panel is simple, and the eye
compares shapes across panels. Keep every panel's scale the same unless the point is shape alone, and say so if not.
Order panels by a meaningful value (largest first) or a natural order. Label each panel with a short title. On a phone,
small multiples stack into one column and still work, where a crowded chart does not. Use four to twelve panels; beyond
that, a table with sparklines may be clearer.

In StateUI: `repeat` one `chart` per category in a grid, each with the same `min` and `max`, or use
`universal.composed.dashboardGrid`, which stacks into one column on a phone.

## Dashboards

### A dashboard answers a few questions for one audience
A dashboard is a screen that answers a few recurring questions for one audience at a glance, Stephen Few's definition
in short. Decide the audience (a store manager, a finance controller, a support lead) and the three to five questions
they check daily or weekly before choosing any chart. A dashboard that tries to serve everyone answers nothing. Separate
operational dashboards (what needs action now: queues, alerts, today's numbers) from analytical ones (how are we doing
over time). Each element should lead to an action or a drill-down; a chart nobody acts on should go. Prefer several
focused dashboards over one long scrolling page.

In StateUI: `universal.composed.dashboardGrid` lays out headline figures and charts in a grid that stacks on a phone.

### Dashboard layout: most important top-left
Dashboard layout follows reading order: in left-to-right languages people scan from the top-left, so the most
important figure goes there, and detail flows down and to the right. Put KPI tiles in one row at the top, the main
trend chart below, and breakdowns and tables after it. Align elements to a grid with consistent gaps, and size charts by
importance rather than filling space evenly. Keep all elements on a screen to the same time range and filters, shown
once at the top; mixing "last 7 days" and "this quarter" without labels misleads. Fit the key content in the first
viewport on a laptop. On a phone, the same order stacks into one column, so the top-left item becomes the first.

In StateUI: the filter and range controls sit in the screen's header, and every `chart`, `stat` and `table` links to
the same filtered records.

### Dashboard drill-down and filtering
Drill-down lets a reader move from a summary to the records behind it. A press on a bar, slice or KPI should open the
filtered list of records it summarises, or apply that category as a filter to the rest of the dashboard. Show active
filters as removable chips with a clear-all action, so nobody forgets a filter is on. Keep the drill path reversible with
the back button or a breadcrumb. Cross-filtering (selecting in one chart filters the others) is powerful but surprising;
make the selected state visible in the source chart. Tooltips show exact values on hover and focus, but nothing important
should exist only in a tooltip, because touch and keyboard users may not see it.

In StateUI: `chart` with `interactive: true` raises `press` with the record key and series; a rule writes the filter
into state, and a `chipList` shows active filters.

### Dashboard data freshness and empty states
Every dashboard should say how fresh its data is ("Updated 09:42" or "Data to 13 Dec"). Live figures should update in
place without reflowing the layout. Show a skeleton while loading rather than a blank or a spinner in each tile, and keep
tile sizes fixed so content does not jump. When a chart has no data for the chosen range, say so in the chart area
("No orders in this period") and offer to widen the range, rather than drawing empty axes. Distinguish zero from
missing: a zero is a value and is drawn; missing data is a gap with a note. When a figure failed to load, show an error in
that tile with a retry, not a zero.

In StateUI: `stat` takes `loading: true` to show a skeleton; `skeleton` holds the place of other content; `chart`
`transition` animates marks to new values.

## Tables

### Table alignment: numbers right, text left
Table alignment follows the data. Numbers align right so units, tens and hundreds line up and magnitudes compare at a
glance; text aligns left because it is read from its start. Align each column header the same way as its data. Dates
are usually left-aligned or centred in a fixed format; codes and identifiers align left. Keep the same number of
decimals in a column. Put the unit or currency in the header ("Amount (EUR)") rather than in every cell, unless the
column mixes currencies. Centre only short, fixed-width values such as icons or check marks. GOV.UK, IBM Carbon and
Material 3 all give the same alignment rule.

In StateUI: a `table` column takes `align: "end"` for numbers, `format` (number, percent, currency, duration, date,
dateTime), `currency` and `fractionDigits`.

### Tabular numerals in tables and figures
Tabular numerals are digits that all have the same width, so columns of numbers line up digit by digit and values do
not shift as they update. Proportional digits, the default in many fonts, make 1,111 narrower than 8,888 and break
alignment. Use tabular numerals in tables, KPI values that change live, timers and financial figures. In CSS this is
`font-variant-numeric: tabular-nums`. Many interface fonts (Inter, Roboto, SF, Segoe UI) support it. Old-style figures
with descenders are for running text, not for tables.

In StateUI: the table's look comes from the theme and its tokens; check a screenshot that number columns align, and
keep `fractionDigits` fixed per column.

### Sticky table headers and pinned columns
A sticky header keeps the column titles in view while a long table scrolls, so readers never lose track of which column
is which. Pin the identifying column (name, number) to the start when the table scrolls sideways, and pin a row-actions
column to the end if there is one. Avoid horizontal scrolling where possible: hide less important columns at narrower
widths, and on a phone show rows as cards of label and value pairs. Give columns a minimum width so headings do not
wrap into many lines, and allow resizing for data-heavy tables.

In StateUI: `table` columns take `pin: "start" | "end"`, `minWidth`, `hideBelow` to drop a column at narrow widths,
and the table `resizable` and `stackBelow` (rows become cards below that width).

### Table sorting and filtering
Sorting and filtering let people find rows in a table. Make sortable columns obvious with a sort control in the header,
show the current sort with an arrow and its direction, and keep a sensible default sort (newest first, or by the value
people rank by). Sorting should be stable and remembered with the view. A quick search box filters across text columns;
per-column filters suit structured fields (status, owner, date range). Always show the number of rows that match and a
way to clear filters. A filter that returns nothing needs an empty state that says so and offers to clear, distinct from
"no records yet". Saved views store a whole query (filters, sort, columns) under a name.

In StateUI: `table` takes `sortBy`, `sortDir`, column `sortable`, `filter` (quick filter text), column `filter: "text" |
"select"`, `where` for fixed filters, the `clearFilters` command, and an `empty` node.

### Table density, row height and zebra stripes
Table density sets how many rows fit and how easy each is to scan. Offer compact for experts scanning many rows and a
comfortable default for occasional users; a compact row is about 32 px and a comfortable one about 48 px in many design
systems *(unverified for each system)*. Zebra stripes (alternate row shading) help the eye follow wide rows across many
columns; thin horizontal lines suit narrow tables and look quieter. Use one or the other, not both, and never vertical
lines between every column. Highlight the row under the pointer, and the selected rows more strongly. Keep a fixed row
height in long, virtualised tables so scrolling is smooth.

In StateUI: `table` takes `density` (compact, comfortable, spacious), `rowHeight` (sm, md, lg, xl for two lines) and
`striped`; column `truncate` sets how many lines a cell may take.

### Table totals and group rows
A totals row sums or averages numeric columns at the bottom of a table, or the top for long tables, and is set apart by
weight or a rule above it. Label it ("Total"). Make clear whether the total covers all records or only the filtered ones;
the filtered total is usually what people expect. Grouped tables show a group row with the group's label, its count and
subtotals, and let the group fold away. Averages of percentages must be weighted, not simple means of the rows; state
which is shown. Totals should use the same format and decimals as the column.

In StateUI: a `table` column takes `total: "sum" | "average" | "min" | "max" | "count"`; `groupBy` groups records under
rows with their value, count and column totals, and `collapsedGroups` holds the folded ones.

### Table row actions and selection
Row actions act on one record: open, edit, duplicate, delete. Make the whole row open the record (or its first cell a
link), and put two or three frequent actions in a trailing actions column or a row menu; hiding every action until hover
makes them invisible to touch and keyboard users. Selection with checkboxes enables bulk actions; show a selection count
and the bulk actions in a bar that appears while rows are selected, with select all and clear. Make clear whether
"select all" means the visible page or every matching record. Inline editing suits quick changes to simple fields;
validate in place and say what is wrong.

In StateUI: `table` takes `selectable: "single" | "multi"` and writes `selected`; `actionBar` shows the count and
bulk actions while records are selected; column `edit` (text, number, date, select, check) edits in place.

### Pagination, load more and infinite scroll in tables
Large tables need a way to show many rows. Pagination suits data people return to, reference and share ("page 3"), and
gives a sense of size. A virtual (windowed) list that loads rows as the reader scrolls suits browsing and long lists in
one place, but makes the footer unreachable and loses position on return unless the app restores it. A "Load more"
button is a middle path. For business records, show the total count either way. Keep sorting and filtering on the
server when the data is large, so the order covers all records, not just the loaded page. Let people choose the page
size within limits (25, 50, 100).

In StateUI: `table` has a virtual body; for a server-paged source it takes `total` and writes `window` for the rows in
view, and `pagination` gives page buttons and a page size for server-paged data.

### Spreadsheets versus tables in business apps
A spreadsheet grid and a data table are different tools. A data table shows records, one per row, with typed columns,
sorting, filtering and row actions; it is the right default for lists of orders, customers or tickets. A spreadsheet lets
people type into any cell, write formulas, format cells and build their own structure; it suits budgets, plans, quotes
and ad hoc models. Do not give people a spreadsheet when they need a list of records with validation, and do not force a
table on people who need to model numbers freely. A spreadsheet can still be bound to records so edits write fields.

In StateUI: `sheet` is a spreadsheet of numbers, text and formulas with frozen rows and columns, filters and
conditional formats; its `source` binds rows to a dataset, and its `dataRange` feeds a `chart` (guide topic
`spreadsheets`).

## Accessibility of charts and tables

### Give every chart a text alternative
A chart's text alternative states what the chart shows in words: its title, what is measured, and the main finding
("Monthly revenue in 2026 rose from 310k to 412k EUR, with a dip in August"). WCAG 2.2 success criterion 1.1.1 requires a
text alternative for non-text content, and a chart is non-text content. The finding in the title and a one or two
sentence description cover most readers, including those who skim. For complex charts, also provide the data as a
table. Generated descriptions should be accurate to the data on screen and update with filters.

In StateUI: `chart` labels its group by `_title` and describes it by `_description`, and draws a visually hidden
`table` of all its values that follows the data.

### Never encode chart meaning by colour alone
Colour alone fails readers with colour vision deficiency (about 1 in 12 men and 1 in 200 women, figures widely cited)
and fails in greyscale print. WCAG 2.2 success criterion 1.4.1 requires that colour is not the only way information is
conveyed. Pair colour with direct labels, distinct line styles or markers, patterns on fills, position, or text. A
legend of coloured swatches alone is not enough for similar hues; direct labels solve it. Non-text graphics that carry
meaning, such as chart lines and bars, need 3:1 contrast against their background under success criterion 1.4.11.

In StateUI: the theme check holds every `color.data.*` colour to 3:1 against `color.surface.base`; label series
directly or keep the legend, which lists names beside swatches.

### Keyboard and screen reader access to chart marks
Interactive charts must work without a mouse. Make the chart one tab stop, let the arrow keys move between marks, and
show the same tooltip on focus that appears on hover. Each mark needs an accessible name with its category, series and
value. Enter or Space on a mark should do what a click does. Do not put essential information only in hover tooltips. For
screen reader users, a data table is often faster than stepping through marks, so offer both.

In StateUI: every `chart` mark has `role="img"` and a name; one mark is the tab stop, Left and Right move between
categories, Up and Down between series, Home and End to the ends, and focus shows the tooltip; with `renderer: "canvas"`
hidden proxy buttons keep the same behaviour.

### Accessible data tables
An accessible data table uses real table markup with header cells for columns (and for rows when the first column names
the row), a caption or a label, and sort state announced on the header ("sorted ascending"). Do not build tables from
generic boxes, and do not use tables for layout. Keep one header row where possible; complex multi-level headers are
hard for screen readers. Selection checkboxes need labels that name the row ("Select order 1042"). When rows become
cards on a phone, each value keeps its label. WCAG 2.2 success criterion 1.3.1 (info and relationships) is the rule
that covers table structure.

In StateUI: `table` draws its rows as a row group with headers and announces the sort through its `_sortAscending` and
`_sortDescending` texts; `stackBelow` keeps labels with values on narrow screens.

## Common mistakes

### Common chart mistakes in business apps
Charts in business apps often fail in the same ways:
- Bar or area axes that do not start at zero, exaggerating differences.
- Pie or donut charts with more than five slices, or several pies compared side by side.
- Dual-axis charts that invite comparisons between unrelated scales.
- 3D effects, shadows and gradients that distort values.
- A different colour for every bar of one series.
- Red and green as the only difference between series.
- Legends far from the data when direct labels would fit.
- Unsorted bars when the order has no meaning.
- Rotated axis labels instead of horizontal bars.
- Truncated or unlabelled axes, missing units or periods.
- Charts for one or two numbers.
- Incomplete current periods drawn as if complete.
- Charts without a title that states what they show.

In StateUI: `ui_screenshot` the screen at desktop and phone widths and check each chart against this list.

### Common dashboard and table mistakes
Dashboards and tables fail in their own ways:
- Too many KPIs, so nothing stands out.
- Mixed time ranges across tiles without labels.
- Vanity numbers with no comparison or target.
- Gauges and decorative charts that use space without adding meaning.
- Data freshness not shown.
- Numbers centred or left-aligned in tables, proportional digits that do not line up.
- Inconsistent decimals in one column.
- Row actions that appear only on hover.
- No empty state for "no results", or one that does not offer to clear filters.
- Infinite scroll on records people need to reference or share.
- Totals that silently cover all records while the table is filtered.
- Filters applied with no visible sign.

In StateUI: link every element of a dashboard to one filtered dataset, so a filter cannot apply to some tiles and not
others.

## Sources

- Edward Tufte: *The Visual Display of Quantitative Information* (data-ink, small multiples, sparklines),
  [edwardtufte.com](https://www.edwardtufte.com/).
- Stephen Few: *Show Me the Numbers*, *Information Dashboard Design*, the bullet graph specification,
  [perceptualedge.com](https://www.perceptualedge.com/).
- Datawrapper Academy: [academy.datawrapper.de](https://academy.datawrapper.de/), including its articles on chart
  choice, colour and labelling.
- Financial Times: [Visual Vocabulary](https://github.com/Financial-Times/chart-doctor/tree/main/visual-vocabulary).
- IBM Carbon: [data visualization](https://carbondesignsystem.com/data-visualization/getting-started/),
  [data table](https://carbondesignsystem.com/components/data-table/usage/).
- Material 3: [data tables and data visualization](https://m3.material.io/).
- Fluent 2: [charts and data](https://fluent2.microsoft.design/).
- Apple Human Interface Guidelines: [charts](https://developer.apple.com/design/human-interface-guidelines/charts).
- GOV.UK: [table component](https://design-system.service.gov.uk/components/table/),
  [data visualisation guidance (Analysis Function)](https://analysisfunction.civilservice.gov.uk/policy-store/data-visualisation-charts/).
- Nielsen Norman Group: [dashboards](https://www.nngroup.com/articles/dashboards-preattentive/),
  [data tables](https://www.nngroup.com/articles/data-tables/).
- W3C: [WCAG 2.2](https://www.w3.org/TR/WCAG22/), [WAI images tutorial: complex images](https://www.w3.org/WAI/tutorials/images/complex/),
  [WAI tables tutorial](https://www.w3.org/WAI/tutorials/tables/).
- ColorBrewer: [colorbrewer2.org](https://colorbrewer2.org/) (sequential, diverging and qualitative schemes).
