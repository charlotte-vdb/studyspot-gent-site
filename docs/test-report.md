# Test report

Written by: Team 25 (Charlotte; Joachim leads research and testing for round 2)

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

**Retest:** planned before the final hand-in, with a second person and the same task.

## The release check

- **Device and browser:** Not run yet
- **What we found with the keyboard only, and at phone width:** Not run yet
- **Our decision:** Not run yet

## Not tested yet

| Not tested | What could go wrong because of it |
| --- | --- |
| Reserving on a phone | Most students reserve on a phone; at 390 px a field or button could be hard to reach |
| The keyboard only and a screen reader | A student who cannot use a mouse may not reach the time slots or hear that a slot is full |
| Finding a room by its facility (task 2) | The filter on /rooms is built in the final step; until then a student has to go through a room's page |
