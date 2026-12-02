# Decision: analytics

Whether the site measures how it is used, and with which tool. Its reader comes later, with one
question: can I change this, and what happens if I do? The starter's
analytics are off until `NEXT_PUBLIC_ANALYTICS` names a tool; see `src/lib/analytics.ts`.

**How to fill in this file**

- Write your own text in the lines and tables under each grey box.
- Replace every TODO, and the hint after it, with your own text. A section that still holds a TODO
  counts as not filled in.
- Delete a line or a table row that you do not use.
- The grey boxes are guidance. The course's checks do not read them, so you may keep them or delete
  them. In the editor, a box is every line from the one that starts with `<table` to the line
  `</td></tr></table>`: to delete a box, delete all of those lines.

## The question

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write in one sentence what had to be decided. Add the need or the requirement behind
it, and what you want the numbers to tell you.

**Example:** Do we measure how the site is used, and with which tool? The library wants to know how
many people who open an event's page go on to reserve a seat (requirement R1).

</td></tr></table>

- **The question:** Do we measure how the site is used, and with which tool?
- **The need or requirement behind it:** The coordinator wants to know how busy each room is, and we want to see how many students who open a room page go on to the confirmation page after a booking (the reservation task, R6).

## Options considered

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write at least two options, one row each: what the option would give, and what it
would cost. One of them is the simplest thing, which is the first row here. The other usual options
for analytics are Vercel Web Analytics, which the starter can switch on, and Matomo, only if someone
already hosts it for you. Add a row for each further option.

**Example:** No analytics: it costs nothing and collects nothing, but we cannot see whether anyone
opens an event's page.

</td></tr></table>

| Option | What it would give | What it would cost |
| --- | --- | --- |
| No analytics | Nothing to set up, and no data about visitors is collected. | We cannot see whether anyone opens a room page or reaches the confirmation page. |
| Vercel Web Analytics | Visits per page, referrers, countries and devices, in the Vercel project we already use. | Two switches; free on the Hobby plan up to 50,000 events a month. It counts visits per page only, not what someone does on a page. |
| Google Analytics | Much more detail: what visitors click, how long they stay, where they leave. | A separate Google account, and it uses cookies, so the site would need a cookie banner. |

## The decision

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write the option you chose as one sentence. Once it is installed, add what you
installed, where its settings are, and how you checked that it does what you expected: the grading
list asks for it. Until then, write "Not installed yet" on those lines. In a team, name who took part
in the decision. Working alone, delete that line.

**Example:** We chose Vercel Web Analytics. It is switched on with `NEXT_PUBLIC_ANALYTICS=vercel` in
Vercel's settings and with **Enable** on the project's Analytics tab. We opened the live site with
the browser's Network tab open, and saw the request named `view` that records a page view.

</td></tr></table>

- **We chose:** Vercel Web Analytics.
- **What we installed, and where its settings are:** Switch 1 is `NEXT_PUBLIC_ANALYTICS=vercel` in the file `.env.production` (pull request #9). Switch 2 is **Enable** on the Analytics tab of the project studyspot-gent-site in Vercel, on Charlotte's account (charlotte-vdb).
- **How we checked that it does what we expected:** On 2 December 2026 I made bookings for Tweekerken on the live site in Safari without an ad blocker. In Vercel Analytics (last 24 hours), the room page `/rooms/tweekerken` and the confirmation page `/rooms/tweekerken/booked` both appeared, with 2 page views on the confirmation page, one for each booking.
- **Who took part in the decision:** The whole team: Charlotte (Content model and data, owner of the Vercel account), Rachelle (Releases and repository), Thibeau (The informational task), Thomas (The transactional task), Léonie (Design and accessibility) and Joachim (Research and testing).

## Why

<table width="100%"><tr></tr><tr><td>

**Guidance.** Give each reason with its evidence: what you checked before you decided. Then say what
that evidence cannot tell you. Two or three reasons are enough.

**Example:** It needs no second account, because the site already runs on Vercel. We read Vercel's
pricing page: the free plan includes page views. That page cannot tell us whether page views alone
will answer our question.

</td></tr></table>

- **Why we chose it:** It was already in the starter and needs only two switches, because the site already runs on Vercel. Vercel's pricing page says the Hobby plan includes 50,000 events a month for free. Vercel's privacy page says it uses no cookies, so we need no cookie banner.
- **What this evidence cannot tell us:** Whether visits per page are enough to know how busy each room is, because a visit to a room page is not the same as a saved booking.

## Consequences

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write what you accepted with the choice, both the good and the bad. One line for each
point below is enough.

**Example:** On the free plan we see page views only, so we cannot count saved reservations. To
leave the tool, we remove the setting and switch Analytics off in Vercel.

</td></tr></table>

- **Its cost in money and in time:** Free on the Hobby plan up to 50,000 events a month; if we go over that, Vercel pauses the counting instead of charging us. Turning it on took a few minutes.
- **Who maintains it:** Charlotte, because the Vercel account is hers.
- **What we give up:** We only see visits per page, not what someone does on a page, and visitors with an ad blocker are not counted. The Hobby plan keeps only one month of data.
- **How we could leave the tool later:** Remove `NEXT_PUBLIC_ANALYTICS` from `.env.production` through a pull request, and switch Analytics off on the project's Analytics tab in Vercel.
- **The data it collects about our users, and whether it needs a cookie banner:** Which pages are visited, the referrer, the country, the device and the browser. It uses no cookies and does not store who someone is, so no cookie banner is needed.

## Facts read on

<table width="100%"><tr></tr><tr><td>

**Guidance.** List each provider's page you read, with its link and the date you read it. Plans and
limits change, so the date tells the next reader how old the facts are. Add a row for each page.

**Example:** Vercel's pricing page for Web Analytics, with its link, read on 20 April 2026.

</td></tr></table>

| Page | Its link | Read on |
| --- | --- | --- |
| Vercel: Pricing for Web Analytics | https://vercel.com/docs/analytics/limits-and-pricing | 2 December 2026 |
| Vercel: Web Analytics, Privacy and Compliance | https://vercel.com/docs/analytics/privacy-policy | 2 December 2026 |

## Review when

<table width="100%"><tr></tr><tr><td>

**Guidance.** Name the event that should make someone look at this decision again. One line is
enough.

**Example:** We review it when the library asks how many reservations come from each event's page,
because the free plan cannot answer that.

</td></tr></table>

We review it when the coordinator asks how many saved bookings each room gets, because visits per page cannot answer that.
