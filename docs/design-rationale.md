# Design rationale

Written by: Team 25 (Charlotte; Léonie leads design and accessibility and takes this file further for the final hand-in)

Why our site looks and behaves the way it does, so whoever changes the design later knows what each choice protects. This is the version of hand-in 2: the layout and colours are still close to the starter, and our own design follows in the final step.

## Sketches

- **Our sketches:** none on paper yet. For hand-in 2 we built on the starter's layout; Léonie sketches the home page and a room page at phone and laptop width before the final hand-in, and they are added here.
- **What we changed between them:** compared with the starter, a room's page now shows its campus, its opening hours and its facilities in "At a glance" and under the room's description, so a student sees where the room is and what it offers before choosing a time.

## Palette and type

| Colour (its name and value) | What it is used for |
| --- | --- |
| `--color-ink` #001c54 | Text and the main buttons |
| `--color-ink-soft` #46597a | Secondary text, such as "(optional)" and labels in "At a glance" |
| `--color-canvas` #ffffff | Page background |
| `--color-link` #0d51d7 | Links and the focus outline |
| `--color-mint` #33dfc8 | Brand colour and success, such as the "Saved" label |
| `--color-yellow-wash` #fff9df | Background of warnings, such as "The study rooms open soon" |
| `--color-coral-wash` #fff0f0 | Background of error messages in the form |

| Text colour | Background colour | Contrast ratio | Measured with |
| --- | --- | --- | --- |
| #001c54 (ink) | #ffffff (canvas) | 16.23:1 | The WCAG 2 relative-luminance formula, computed on 1 December 2026 |
| #46597a (ink-soft) | #ffffff (canvas) | 7.07:1 | The same formula |
| #0d51d7 (link) | #ffffff (canvas) | 6.61:1 | The same formula |
| #001c54 (ink) | #fff9df (yellow-wash) | 15.35:1 | The same formula |
| #001c54 (ink) | #fff0f0 (coral-wash) | 14.66:1 | The same formula |
| #001c54 (ink) | #33dfc8 (mint) | 9.68:1 | The same formula |

- **Our fonts and sizes:** Hanken Grotesk for headings and body text, as in the starter; body text at the browser's default size, headings larger and bold.
- **Why these colours and fonts fit our users:** every text pair is above 4.5:1, so the site stays readable on a phone in a bright study hall. A plain sans-serif reads well on small screens, which most students use to reserve.

## Layout at phone and laptop width

| Page | On a phone (390 px wide) | On a laptop (1100 px wide) |
| --- | --- | --- |
| Study rooms (`/rooms`) | One column of room cards | The same column of cards, at most about 750 px wide, so lines stay short |
| A study room (`/rooms/<slug>`) | "At a glance" comes first, then the description, the facilities and the reservation form | The description, facilities and form on the left; "At a glance" stays in a column on the right |
| Home (`/`) | The tagline, the title and the study rooms block under each other | The same blocks, with more space around them |

## The principles we applied

| Principle | What we did | Where it shows on our site |
| --- | --- | --- |
| Visibility of system status | Each time slot says how many places are left, and the button says "Saving your booking…" while the form is sent | A room's page and its reservation form |
| Error prevention | A full time slot shows "Full" and cannot be chosen, and a time that has started is not offered | The time slots on a room's page, for example the full slot on Ufo |
| Signifiers | Facilities and campuses are underlined links, and the main button is a dark filled block | A room's page |
| Fitts's Law | Each time slot is a large row that can be tapped anywhere, not only on its small round button | The time slots on a room's page |

## Forms and feedback

**Form:** the reservation form, on each study room's page (`/rooms/<slug>`)

| State | What the user sees |
| --- | --- |
| Empty | The time slots, **Your name** (required), **Your e-mail address** (required) and **Note** (optional), and the notice that this is a practice project |
| Pending | The button says "Saving your booking…" and cannot be pressed again |
| Invalid | A message at the top, such as "Your booking was not saved. Check the 2 fields marked below.", with a message at each field, such as "Enter your name."; what was typed stays |
| Full | A full slot shows "Full" and cannot be chosen; when every slot is full the page says "Every time slot is full." |
| Failed | "Your booking was not saved because of a problem on our side. Please try again in a minute." |
| Repeated | "This form already saved a booking. Reload the page to make another booking."; the same form never saves two bookings |
| Saved | The confirmation page: "Booking saved" and "Your booking is saved.", with the room, the time and the place |

## What makes it our own

- **What differs from the starter:** our own words everywhere (StudyspotGent, study rooms, seats), our own content model with campuses and facilities, and pages for each campus and facility.
- **What we kept from the starter, and why it fits our users:** the colours, the font and the form layout, because they already pass the contrast checks and work well on a phone. Our own palette, fonts and images follow in the final step, led by Léonie.
