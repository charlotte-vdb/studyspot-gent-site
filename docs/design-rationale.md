# Design rationale

Written by: Team 25 (Charlotte; Léonie leads design and accessibility and takes this file further for the final hand-in)

Why our site looks and behaves the way it does, so whoever changes the design later knows what each choice protects. This is the version of the final hand-in, with our own palette and heading font.

## Sketches

- **Our sketches:** Léonie sketched the home page and a room page (Tweekerken) on paper on 2 December 2026, each at phone and laptop width, all four on one sheet, with notes on the colours (yellow, blue, the brick frame).

  ![Four paper sketches: the home page and a room page, each at laptop width on the left and phone width on the right](sketches.jpg)

  On the phone, the menu sits under the logo over two lines and every block comes under the one before it. On the laptop, the menu sits next to the logo, and on a room page "At a glance" moves to a column on the right of "About the room" and "Facilities".
  
- **What we learned from the sketches:** on the phone sketch of a room page, "At a glance" and the room's text already fill the screen before the reservation form starts. On the live site a student then scrolls past 18 time slots to reach the name and e-mail fields. A better way is to choose a day first and show only that day's time slots. We have not built this yet; it is on our list for after the final hand-in.
- **What we changed compared with the starter:** a room's page now shows its campus, its opening hours and its facilities in "At a glance" and under the room's description, so a student sees where the room is and what it offers before choosing a time.

## Palette and type

Our own palette, chosen on 2 December 2026 to replace the starter's: dark ink on warm paper, like a page in a library book, a deep blue for links, and the brick red of Ghent's old buildings as our signature colour. The values are in `src/app/(site)/globals.css`.

| Colour (its name and value) | What it is used for |
| --- | --- |
| `--color-ink` #1f2433 | Text, frames and the main buttons |
| `--color-ink-soft` #4b5163 | Secondary text, such as "(optional)" and labels in "At a glance" |
| `--color-canvas` #fbf7f0 | Page background, a warm paper white |
| `--color-link` #1f4e79 | Links and the keyboard focus ring |
| `--color-coral` #e07a55 (brick) | Our signature colour (`--color-brand`): the solid offset behind framed items and the marker on the page you are on; also the mark of an error |
| `--color-mint` #7fbf97 | Success, such as the "Saved" label |
| `--color-yellow` #e8a92b | Warnings |
| `--color-yellow-wash` #fdf6e3 | Background of warnings, such as "The study rooms open soon" |
| `--color-coral-wash` #fcefe9 | Background of error messages in the form |
| `--color-coral-tint` #f2c2b0 (light brick) | Background of the title box at the top of every page, such as a room's name |
| `--color-yellow-tint` #f7dfa6 (warm yellow) | Background of the big welcome box on the home page |

| Text colour | Background colour | Contrast ratio | Measured with |
| --- | --- | --- | --- |
| #1f2433 (ink) | #fbf7f0 (canvas) | 14.48:1 | The WCAG 2 relative-luminance formula, computed on 2 December 2026 |
| #4b5163 (ink-soft) | #fbf7f0 (canvas) | 7.40:1 | The same formula |
| #1f4e79 (link) | #fbf7f0 (canvas) | 8.11:1 | The same formula |
| #1f2433 (ink) | #fdf6e3 (yellow-wash) | 14.33:1 | The same formula |
| #1f2433 (ink) | #fcefe9 (coral-wash) | 13.74:1 | The same formula |
| #1f2433 (ink) | #7fbf97 (mint) | 7.22:1 | The same formula |
| #1f2433 (ink) | #e07a55 (brick) | 5.22:1 | The same formula |
| #1f2433 (ink) | #e8a92b (yellow) | 7.47:1 | The same formula |
| #1f2433 (ink) | #f2c2b0 (light brick) | 9.66:1 | The same formula |
| #1f2433 (ink) | #f7dfa6 (warm yellow) | 11.82:1 | The same formula |
| #4b5163 (ink-soft) | #f7dfa6 (warm yellow) | 6.05:1 | The same formula |

Léonie checked the new palette on 2 December 2026 on the live site, at phone and laptop width, and agrees with it: the warm paper and brick colour fit a library in Ghent, and the text stays easy to read.

The focus ring (#1f4e79) has 8.11:1 against the page, well above the 3:1 that a non-text mark needs. The bright accents are never the colour of running text: text on them stays ink. A state is never shown by colour alone; there is always a word too ("Error", "Saved").

- **Our fonts and sizes:** headings in Georgia, a serif, like the spines and title pages of library books; it is on almost every computer and phone, so nothing extra has to load, and a phone without it shows its own serif. Body text stays in Hanken Grotesk, a plain sans-serif that reads well on small screens, at about 17 px.
- **Why these colours and fonts fit our users:** students reserve a seat on their phone, often in a bright study hall or on the way there. Every text pair is far above 4.5:1, so the site stays readable there. The warm paper and the serif headings say "library" at a glance; the brick colour ties the site to Ghent.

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
- **Our own look:** our own palette (ink on warm paper, brick as the signature colour), serif headings and an open book as the logo instead of the starter's bicycle.
- **What we kept from the starter, and why it fits our users:** the body font, the spacing and the form layout, because they work well on a phone and pass the accessibility checks.
