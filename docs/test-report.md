# Test report

Written by: Team 25 (Charlotte; Joachim leads research and testing for round 2; Léonie did the release check)

What we learned by watching a person use our site. The report grows in two rounds: round 1 is below; round 2 and the release check follow before the final hand-in.

## What was tested, and how

- **Task:** "Reserveer een studieplek in Tweekerken voor volgende week. Gebruik verzonnen gegevens." (Reserve a study seat in Tweekerken for next week. Use made-up details.)
- **Who took part:** one fellow student, not a member of our team
- **Success:** the student reserves a seat in a time slot of Tweekerken without help, and sees the confirmation
- **Version of the site:** the live site, https://studyspot-gent-site.vercel.app, after pull request #7
- **Device and browser:** a laptop with Chrome
- **Place:** the library
- **Date of the test:** 1 December 2026

The student completed the reservation without help.

## What we saw

| # | Behaviour (what you saw) | Interpretation (what you think it means) | Uncertainty (what you are not sure of) |
| --- | --- | --- | --- |
| 1 | The student said that the photo was misleading. The pages showed the starter's photo of bicycle tools. | A photo of bicycle tools suggests a repair service, not a place to study, so it makes a student doubt whether they are on the right site. | We watched one person, and we do not know whether the photo slowed the reservation down. |

## What we changed, and the retest

- **Finding:** 1
- **Fixed or not fixed:** fixed, because it was the only problem we saw and it can make a student leave the site.
- **What we changed:** the home page, the study rooms list and every room page no longer show the bicycle-tools photo. They show no photo until we upload one of a study room under the name studyspot-photo.
- **Pull request:** #8
- **Retest:** On 3 December 2026, a new participant was asked to book a study spot at Tweekerken for the following week. On the homepage, he clicked “Book a time slot” in the Rozier section and booked a spot at Rozier. The booking went through, but the participant did not book at Tweekerken.

## Round 2

On 2 December 2026, Bram, a student outside the project team, tested the live site at the Waregem library using Google Chrome on an HP laptop. The task was to book a study spot at Tweekerken for the following week.

Bram clicked “Study rooms” on the homepage and landed on the Rozier page. He had trouble finding Tweekerken and ended up booking a spot at Rozier for Thursday, 3 December. He completed the booking without help, but the location and date did not match the task.

The session revealed a navigation problem. It did not establish whether removing the misleading photo in pull request #8 resolved the issue observed in Round 1.
- **What we changed:** The “Study rooms” button on the homepage now opens the list of all study rooms (pull request #33).

## The release check

Run on 2 December 2026 on the live site, https://studyspot-gent-site.vercel.app. Léonie had Claude (an AI assistant) run the steps in the browser of the Claude desktop app on her computer, and Léonie checked the Facility list with the keyboard herself.

- **Device and browser:** Léonie's MacBook, the browser built into the Claude desktop app (Chromium); Léonie's own check in Chrome
- **Network:** the campus Wi-Fi

| Test | Task | Result | What went wrong |
| --- | --- | --- | --- |
| Keyboard only | Reserve a seat in Tweekerken | Done | Nothing blocked it. The focus was visible on every link, time slot, field and button; on the dark "Book this slot" button the focus ring is thin and light, so it is harder to see. |
| Keyboard only | Find a room with the Silent zone filter | Done | Silent zone can be chosen in the Facility list with the keyboard, with a clear focus ring. After Tab to "Show rooms" and Enter, the list showed "Study rooms with Silent zone: 2". |
| 390 px wide | Reserve a seat in Tweekerken | Done | No sideways scrolling and all text readable. On a phone the form comes after 18 time slots, so it is a long scroll. |
| 390 px wide | Find a room with the Silent zone filter | Done | No sideways scrolling. Large empty spaces between the title, the filter and the results, and "Wi-Fi" breaks over two lines. |

- **What we did not test:** no screen reader, no real phone (only a 390 px view), no iPhone or Safari, no Firefox.
- **Our decision:** the site is ready to release. We note the thin focus ring on the dark button and the empty space on /rooms for a later fix.

## Not tested yet

| Not tested | What could go wrong because of it |
| --- | --- |
| Reserving on a real phone | We only checked a 390 px view on a laptop; on a real phone the keyboard can cover a field or button |
| A screen reader | A blind student may not hear which time slot is chosen or that a slot is full |
| Safari and an iPhone | Safari can show the Facility list and the focus ring differently from Chrome |
