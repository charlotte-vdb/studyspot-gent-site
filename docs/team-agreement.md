# Team agreement

How your team works together. Every member reads it at the start, and you read it again when something
goes wrong.

Written by: Team 25 (Thibeau, Joachim, Léonie, Charlotte, Thomas, Rachelle)

## Members, roles and pairs

| Role | Member | Works in a pair with |
| --- | --- | --- |
| Releases and repository | Rachelle | Charlotte |
| Content model and data | Charlotte | Rachelle |
| The informational task | Thibeau | Joachim |
| The transactional task | Thomas | Léonie |
| Design and accessibility | Léonie | Thomas |
| Research and testing | Joachim | Thibeau |

- **How we share the roles:** As the course's default for our team size: six members, one role each, in three pairs (task 1, task 2, and the content model with releases). Charlotte is the owner: the repository, the Vercel project and the Neon database are in her accounts, so she does every step in Vercel and Neon.

## How we communicate

- **Where we talk:** one WhatsApp group for everything about the project.
- **How quickly we answer a teammate:** within one working day.
- **When and how long we meet:** 30 minutes every week, right after the class of Building better websites, in person or on Teams.
- **Where we write down what we agreed:** the member who leads the meeting writes three lines of notes in the WhatsApp group.

## How we decide

- **What a role holder decides alone:** choices inside their role, which they tell the team in the group chat.
- **What needs the pair:** a change to the content model needs Charlotte and Rachelle; a change to the steps of a task needs that task's pair.
- **What needs the whole team:** a change to the brief, to the two user tasks or to their ranking.
- **How we settle a disagreement, and when we write a decision record:** if we cannot agree in one meeting, the role holder decides and writes a decision record in `docs/decisions/`.

## When a pull request is done

The author of a pull request merges it when all of this is true:

- The author tried the change on its preview, at a narrow width too when something visible changed.
- Its AI note is filled in.
- The starter's checks have finished. The author read what they say, and fixed what a red check found
  when that was possible.
- A change to the content model has its migration. Only the content-model pair creates migrations.
- A change to the reservation form is tried once with a full time slot before it is merged, because a full time slot must never accept a reservation.

We ask a teammate for a review when the author is not sure of a change.

## The AI note

Every pull request has the section *AI note: what I asked AI, and what I checked*, under that exact
heading. The note is one or two lines and has two parts: *What I asked AI* and *What I checked*. When
no AI tool was used, the note says "No AI used".

- **How we check what an AI tool wrote before we use it:** we read every line before we commit it, run it with `npm run dev`, and try the change on the preview with made-up data. Code we cannot explain to our pair partner is not merged.

## When someone stops contributing

- **What counts as stopping for us:** no answer in the group chat for three working days, or a task left open a week after its date.
- **What the pair does first:** the pair partner contacts the member directly and asks what is in the way.
- **What the whole team does next:** at the next weekly meeting we agree a new date and, if needed, a smaller task; the second time, we share that member's tasks out again.
- **How we record what happened:** We change this agreement when we share the roles or the work again.

## Agreed by

| Member | Date |
| --- | --- |
| Thibeau | 1 December 2026 |
| Joachim | 1 December 2026 |
| Léonie | 1 December 2026 |
| Charlotte | 1 December 2026 |
| Thomas | 1 December 2026 |
| Rachelle | 1 December 2026 |
