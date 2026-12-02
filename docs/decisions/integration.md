# Decision: an integration

Whether the site connects to another service, and to which. Its reader comes later, with one
question: can I change this, and what happens if I do?

**How to fill in this file**

- Write your own text in the lines and tables under each grey box.
- Replace every placeholder and its hint with your own text. Complete every section.
- Delete a line or a table row that you do not use.
- The grey boxes are guidance. The course's checks do not read them, so you may keep them or delete
  them. In the editor, a box is every line from the one that starts with `<table` to the line
  `</td></tr></table>`: to delete a box, delete all of those lines.

## The question

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write in one sentence what had to be decided. Add the need of your users behind it,
or the requirement it serves, and what forces a choice now.

**Example:** Do we show a map of the way to the library, and from which service? Users who reserve
a seat need to find the building (requirement R4).

</td></tr></table>

- **The question:** Which map should we embed on the Contact page?
- **The need or requirement behind it:** Students need to see where StudyspotGent is and be able to open the map on a separate page.
  
## Options considered

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write at least two options, one row each: what the option would give, and what it
would cost. No integration at all is an option too: it is the first row here. Choose your
integration from the course's suggested list (Integration Patterns: APIs and Webhooks, Your
integration project's candidates):
- a chat window (tawk.to);
- an e-mail service for confirmations (Resend);
- a booking calendar (Cal.com);
- a newsletter sign-up;
- a map (OpenStreetMap).

None of these has been tried with this starter, so check the one you choose yourself. The brief rules
out payments, so the list has no payment provider. Add a row for each further option.

**Example:** No integration: the address as text on the "Visit us" page. It costs nothing and sends
no data to anyone, but a user must look up the way in another app.

</td></tr></table>

| Option | What it would give | What it would cost |
| --- | --- | --- |
| No integration | Show the address as text on the Contact page. | Visitors have to look up the location in another app. |
| OpenStreetMap embed | Show an interactive map on the Contact page, with a link to open it separately. | OpenStreetMap receives the visitor’s IP address when the map loads. The map has no separate marker for each campus. |
| Google Maps embed | Show an interactive Google Maps map on the Contact page. | The visitor’s browser connects to Google when the map loads. |

## The decision

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write the option you chose as one sentence. Once it is installed, add what you
installed, where its settings are, and how you checked that it does what you expected: the grading
list asks for it. Until then, write "Not installed yet" on those lines. In a team, name who took part
in the decision. Working alone, delete that line.

**Example:** We chose a map from OpenStreetMap on the "Visit us" page. Its code is in the page's
file, with the library's place in it. We opened the page on the live site, on a phone and on a
laptop: the map shows the marker on the library.

</td></tr></table>

- **We chose:** We chose the OpenStreetMap embed for the Contact page.
- **What we installed, and where its settings are:** We added an OpenStreetMap embed to `/contact`. The map settings are in the embed URL on that page. No account or API key is needed.
- **How we checked that it does what we expected:** On 2 December 2026, I opened `/contact` on the live site and confirmed that the map loaded. I clicked “Open the map on its own page” and confirmed that the map opened on a separate page.
- **Who took part in the decision:** Joachim.

## Why

<table width="100%"><tr></tr><tr><td>

**Guidance.** Give each reason with its evidence: what you checked before you decided. Then say what
that evidence cannot tell you. Two or three reasons are enough.

**Example:** The map needs no account and no key: we read OpenStreetMap's page on embedding a map.
The events coordinator told us that people phone the library to ask the way. Her answer cannot tell
us how many users would look at a map.

</td></tr></table>

- **Why we chose it:** The OpenStreetMap embed is free to use and requires no account or API key. It also avoids sending map requests to Google. On the live Contact page, I verified that both the embedded map and the link to open it separately worked.
- **What this evidence cannot tell us:** This check did not test whether students can use the map to find their way to each campus.

## Consequences

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write what you accepted with the choice, both the good and the bad. One line for each
point below is enough.

**Example:** OpenStreetMap receives each user's internet address when the map loads, and our
privacy page says so. When the service is down, the page still shows the address as text.

</td></tr></table>

- **The accounts it needs, and its cost in money and in time:** The embed is free and requires no account or API key. Updating the map location takes time if the location changes.
- **Who maintains it:** The StudyspotGent team maintains the embed and link. The OpenStreetMap Foundation operates the map service.
- **What we give up:** The embedded map has no separate marker for each campus.
- **How we could leave the service later:** Remove the embed and its link from the Contact page and show the address as text.
- **The personal data that leaves our site, and whether it needs a cookie banner:** OpenStreetMap receives the visitor’s IP address when the map loads. The live check covered the map and its link. Whether the embed uses any cookies or trackers that require consent has yet to be verified.
- **What happens to our site when the service is down:** The Contact page can still load, but the embedded map and the link to the standalone map may be unavailable.

## Facts read on

<table width="100%"><tr></tr><tr><td>

**Guidance.** List each provider's page you read, with its link and the date you read it. Plans and
limits change, so the date tells the next reader how old the facts are. Add a row for each page.

**Example:** OpenStreetMap's page on embedding a map, with its link, read on 20 April 2026.

</td></tr></table>

| Page | Its link | Read on |
| --- | --- | --- |
| OpenStreetMap Wiki — Embeddable HTML | https://wiki.openstreetmap.org/wiki/Export#Embeddable_HTML | 2 December 2026 |
| OpenStreetMap Foundation — Privacy Policy | https://osmfoundation.org/wiki/Privacy_Policy | 2 December 2026 |
| Belgian Data Protection Authority — Cookies and other trackers | https://www.dataprotectionauthority.be/professioneel/thema-s/internet/cookies | 2 December 2026 |

## Review when

<table width="100%"><tr></tr><tr><td>

**Guidance.** Name the event that should make someone look at this decision again. One line is
enough.

**Example:** We review it when the library moves, or when the map stops loading on the live site.

</td></tr></table>

Review this decision if the map or its link stops working, if the provider changes its privacy practices, or if we need a separate marker for each campus.
