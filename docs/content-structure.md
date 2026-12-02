# Content and structure

Written by: Team 25 (Charlotte, with the content model and data role)

What content our site holds and how it is organised. Our transactional task saves into the starter's `bookings` collection, with the name in its `name` field, as `src/course-check.config.ts` says.

## Content inventory

| Content | User question | Source | Kept up to date by (a role) | Pages | Status |
| --- | --- | --- | --- | --- | --- |
| Study rooms: name, campus, number of seats, opening hours, facilities, short description | Which room suits me, and where is it? | Our test data; the real addresses of the UGent buildings | Content model and data, in `/admin` | Study rooms list, each room's page, each campus page, each facility page | Checked |
| Time slots with places left | When can I come, and is there still a seat? | Our test data, added in `/admin` for the coming weeks | Content model and data | Each room's page | Checked |
| Campuses: name, address, opening hours, description | How do I get there? | The addresses on ugent.be | Content model and data | Each campus page, each room's page | Checked |
| Facilities: silent zone, power sockets, Wi-Fi, evening opening | Does the room have what I need? | Our test data | Content model and data | Each facility page, each room's page | Checked |
| The confirmation of a reservation | Is my seat saved? | The booking task of the starter | The transactional task | The confirmation page | Checked |
| What the reservation form keeps, who sees it, how long | Can I trust the form with my details? | Our privacy decision in the brief | Research and testing | Privacy | Written |
| Home, About and Contact texts | What is this site, and who runs it? | The brief | Design and accessibility | Home, About, Contact | Written |

## Content model

| Collection | Its fields |
| --- | --- |
| Study rooms (`clinics` in the code) | name, slug, day, start time, end time, summary, opening hours, facilities, campus (`library`), time slots (join) |
| Time slots (`timeSlots`) | study room, starts at, places (seats in this slot), bookings (join, editors only) |
| Bookings (`bookings`) | time slot, name, e-mail address, note |
| Facilities (`facilities`) | name, slug, description, rooms (join) |
| Campuses (`libraries` in the code) | name, slug, address, opening hours, description, rooms (join) |

| Relation between | One-to-many or many-to-many |
| --- | --- |
| Campus and study rooms | One-to-many: a campus has several rooms, a room is on one campus |
| Study room and time slots | One-to-many: a room has many time slots |
| Time slot and bookings | One-to-many: a slot has as many bookings as it has places |
| Study rooms and facilities | Many-to-many |

- **Our many-to-many:** study rooms and facilities. A room's page (`/rooms/<slug>`) lists its facilities as links; a facility's page (`/facilities/<slug>`) lists every room that has it. The link is stored once, on the room, and the facility reads it back with a join.
- **Our drawing:** the diagram below, which GitHub draws from its text.

```mermaid
erDiagram
  CAMPUS ||--o{ STUDY_ROOM : "has"
  STUDY_ROOM }o--o{ FACILITY : "offers"
  STUDY_ROOM ||--o{ TIME_SLOT : "has"
  TIME_SLOT ||--o{ BOOKING : "holds"
```

## Sitemap

| Page | Address | Its job | Leads to |
| --- | --- | --- | --- |
| Home | `/` | Says what StudyspotGent is and leads to the study rooms | Study rooms, Opening hours, About, Contact |
| Study rooms | `/rooms` | Lists every study room with its campus, opening hours and facilities; a filter shows only the rooms with one facility, such as `/rooms?facility=silent-zone` | Each room's page |
| A study room | `/rooms/<slug>` | Shows the room, its campus and the campus address, its facilities and time slots, and the reservation form | Its campus page, its facility pages, the confirmation |
| Opening hours | `/opening-hours` | Lists when each study room is open, campus by campus | Each room's page |
| A facility | `/facilities/<slug>` | Lists the rooms with that facility | Each room's page |
| A campus | `/libraries/<slug>` | Shows the address, the opening hours and the rooms of the campus | Each room's page |
| About | `/about` | Who runs the site and how reserving works | Contact |
| Contact | `/contact` | The e-mail address, the place and a map of the centre of Ghent | Home |

| Page that does not count | Address |
| --- | --- |
| The confirmation page | `/rooms/<slug>/booked` |
| The privacy page | `/privacy` |
| The not-found page | Any address that does not exist, such as `/clinics`: it says the page was not found and links back to the home page |

## Navigation labels

- **The words in our main menu:** Home, Study rooms, Opening hours, About, Contact
- **Why users will understand these words:** students say they look for "a place to study" or "a study room", not a "reading room" or a "clinic", so the menu uses "Study rooms". "Opening hours" is the plain phrase students use when they ask when a room is open.

## Each user task, step by step

**Task 1:** reserve a seat in a study room for one time slot

1. On the home page (`/`), the user chooses **Study rooms** in the menu.
2. The study rooms list (`/rooms`) shows the five rooms. The user opens **Tweekerken**.
3. The room's page shows the campus, the opening hours, the facilities and, under **Book a time slot**, the coming time slots, each with "… places left".
4. The user chooses a time slot, fills in **Your name** and **Your e-mail address** (made-up details, ending in .example), and chooses **Book this slot**.
5. The confirmation page says "Your booking is saved." and shows the study room, the time and the campus address.

**Task 2:** find the study rooms that have what you need

1. On the home page (`/`), the user chooses **Study rooms** in the menu.
2. The study rooms list (`/rooms`) shows all five rooms, each with its campus, opening hours and facilities.
3. Under **Facility**, the user chooses **Silent zone** and **Show rooms**.
4. The address becomes `/rooms?facility=silent-zone` and the list says "Study rooms with Silent zone: 2": Boekentoren and Sterre. The user opens one and books it as in task 1.

Another way to the same rooms: on a room's page, under **Facilities**, the user chooses **Silent zone**; the facility's page (`/facilities/silent-zone`) lists the same two rooms.
