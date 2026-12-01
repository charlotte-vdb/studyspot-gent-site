# Project brief

Written by: Team 25 (Thibeau, Joachim, Léonie, Charlotte, Thomas, Rachelle)

The short description of our site: who it is for and what it does.

## What the site is for

- **The promise:** StudyspotGent helps students in Ghent to reserve a quiet study place in a library near them, so that the libraries know before each time slot how many seats are taken and can spread students over their reading rooms.
- **Who runs it:** StudyspotGent, a made-up joint service of four libraries in Ghent. One coordinator keeps the reading rooms and their time slots up to date.
- **What it offers:** free study seats in the reading rooms of four libraries (De Leeshoek near the Korenmarkt, Bib Blauwe Toren in Sint-Pieters, Studiehuis Muide and De Leeskelder in Gentbrugge), reserved per time slot of a few hours.
- **Real or made up:** made up. The four libraries and all reservations are test data. The reading rooms are named after Ghent University buildings (Boekentoren, Ufo, Tweekerken, Sterre, Rozier) so that students recognise them, but StudyspotGent is not a service of Ghent University, and no real library or university runs or endorses this site.

## Its users

| Kind of user | What they come to do | What they have when it is done |
| --- | --- | --- |
| A student who studies for exams | Reserve a seat for a morning or an afternoon in a quiet reading room near home or campus | A confirmed seat, with the library, the room, the time and the address |
| A student with specific needs (a power socket for a laptop, a silent room, a room open in the evening) | Find the rooms that have what they need | A short list of rooms that fit, with where they are and when they are open |
| The library coordinator | See the reservations of a room and a time slot | The number of seats taken, so that she knows whether to open an extra room |

| Comparable site (its address) | Date we looked | One thing we learned from it |
| --- | --- | --- |
| De Krook, Ghent's main library (https://dekrook.be) | Planned before hand-in 2 | We will note how it shows its study places and opening hours |
| UGent library (https://lib.ugent.be) | Planned before hand-in 2 | We will note how students find and reserve a study place there |

| What we do not know yet | How and when we will find out |
| --- | --- |
| How long students want a time slot to be (2 hours, a half day, a full day) | We ask five fellow students before hand-in 2, and note their answers in the test report |
| Which need matters most when choosing a room: silence, power sockets, or distance | Same five students: they rank the three; we use the result to order the filter |

## The two tasks, ranked

1. **Task 1 (the primary task):** A student reserves a seat in a library's reading room for one time slot.
   - **Type:** transactional
   - **Outcome:** the reservation is saved for a time slot that still had a free seat, and the student sees a confirmation with the library, the room, the time and the address.
   - **When it fails:** a student cycles to a library that turns out to be full during the exams, and the library cannot see how busy its rooms will be.
2. **Task 2:** A student finds the reading rooms that have what they need, such as a silent zone, power sockets or evening opening hours.
   - **Type:** informational
   - **Outcome:** the student knows which rooms fit, in which library, and when they are open.
   - **When it fails:** the student can still open each library's page one by one, or ask at the desk.

**Why task 1 must work first:** reserving is the only thing that tells a library how many seats are taken, and it is what a student loses most without. Finding a room without being able to reserve it still leaves the student unsure of a seat. That is why we build and test the reservation first.

## Constraints

- Test data only: made-up names, e-mail addresses and bookings, never real personal data.
- No payments.
- Free plans only.
- E-mail addresses on the site end in .example. StudyspotGent has one coordinator and no budget for paid software, so a reservation must need no manual approval.

## Not in this version

| Left out | Why | We look at it again when |
| --- | --- | --- |
| Choosing one specific seat on a floor plan | A seat in the right room and time slot is what students need; a seat map adds much work | Students tell us in testing that they want a seat by the window or a socket |
| Student accounts and log-in | A name and an e-mail address are enough to reserve, and an account is one more step before a seat | Students reserve so often that typing their details each time annoys them |
| A waiting list for full time slots | We found no need for one yet | Time slots are full more than two days before they start |
