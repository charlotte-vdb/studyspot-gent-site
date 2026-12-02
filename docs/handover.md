# Hand-over

Written by Rachelle (`rachelle-web`) and Charlotte (`charlotte-vdb`).

Everything the next owner of this site needs. Never write a password, a secret or a connection string in this file.

## Who owns what

- Live site: https://studyspot-gent-site.vercel.app
- Repository: https://github.com/charlotte-vdb/studyspot-gent-site
- Admin screen: https://studyspot-gent-site.vercel.app/admin

| Service | What it holds | Owner (account name, not the password) |
| --- | --- | --- |
| GitHub | the code | `charlotte-vdb` (team repository owned by Charlotte; team members have collaborator access) |
| Vercel | the live site and its settings | `charlotte-vdb` (project `studyspot-gent-site`, holds environment variables and production settings) |
| Neon | the database (connected through Vercel) | `charlotte-vdb` (PostgreSQL database linked via `DATABASE_URL` in Vercel) |
| Vercel Blob | the images | `charlotte-vdb` (media storage linked via `BLOB_READ_WRITE_TOKEN` in Vercel) |

| Responsibility | Owner (a role) | Who can log in | Last tested |
| --- | --- | --- | --- |
| Content | Content model and data | Team members with editor/admin accounts in `/admin` (`charlotte-vdb` and the Content model and data owner) | 2 December 2026, when study spots and time slots were checked in `/admin` |
| Access | Releases and repository | `charlotte-vdb` (GitHub, Vercel, Neon) and the Releases and repository owner in `/admin` | 2 December 2026, when collaborator permissions and `/admin` access were verified |
| Updates | Releases and repository | Releases and repository owner (via pull requests on `charlotte-vdb/studyspot-gent-site`) | 2 December 2026, when the CI build and checks ran on GitHub |
| Monitoring | Research and testing | Research and testing owner and The informational task / The transactional task owners | 2 December 2026, when `/api/course-check?include=team&code=T25-95JR` and the live booking form were checked |
| Backup and restore | Releases and repository | `charlotte-vdb` (Neon dashboard and GitHub repository history) | No role yet: Neon keeps automatic point-in-time history, and GitHub reverts code, but a full database restore on test data has not been run yet |
| Ownership | Releases and repository | `charlotte-vdb` (currently owns GitHub, Vercel, Neon and Vercel Blob; gap: accounts must be transferred to the organisation before handover) | 2 December 2026, confirmed all four services are active under `charlotte-vdb` |

- Who edits which content in `/admin`: The Content model and data owner and The informational task owner edit study spot descriptions, opening hours, addresses and available time slots in `/admin`.
- How a new editor gets an account: An existing admin (`charlotte-vdb` or the Releases and repository owner) logs into `https://studyspot-gent-site.vercel.app/admin`, opens **Users**, creates a new user with the editor role and shares the temporary login details securely (never in Git).
- What needs a developer: Adding new database fields or collections, changing the reservation form logic, updating Payload CMS or Next.js dependencies, and fixing broken builds require a developer (Releases and repository / The transactional task owner) via a pull request.

## Left out, and in which order

1. Student accounts and login: Today students book a study spot without logging in, so they cannot view a personal overview of their past or upcoming reservations.
2. Cancelling or editing an existing reservation: Once a booking is submitted, a student cannot cancel or reschedule it themselves and must contact a staff member to remove it in `/admin`.
3. Automated confirmation emails: Students only see an on-screen confirmation after booking and do not receive an email receipt or calendar invite.
4. Real photography of every study location: Several study spots still use placeholder or starter images instead of real photos of the rooms, desks and power outlets.

- What does not work yet, or could break:
  - Concurrent bookings for the last spot: If two students submit the booking form for the same time slot at the exact same second, capacity validation may not block both.
  - Database restore procedure: Automatic backups exist in Neon, but restoring a database snapshot has never been tested end-to-end.
  - Unverified edge cases on older mobile browsers: Screen-reader and narrow-screen (390 px) checks were run on modern browsers, not on every older device.
- What to do about it:
  - Check `/admin` -> **Bookings** before busy study periods (such as exam weeks) to spot and resolve any duplicate bookings manually.
  - Test a Neon database restore on a preview branch before making major schema changes, and always test new form changes on a Vercel preview URL at 390 px width before merging.

## How you will know it works

- Weekly health and booking check: Once a week (for example every Monday morning), make one test booking on `https://studyspot-gent-site.vercel.app` using the team code `T25-95JR` in the name, verify it appears in `/admin` -> **Bookings**, and open `https://studyspot-gent-site.vercel.app/api/course-check?include=team&code=T25-95JR`: it must return `"status":"ok"`. If it does not return `"status":"ok"` or the booking fails, the Monitoring owner immediately alerts the Releases and repository owner.
- Reservation activity before peak days: Count the number of bookings per study spot in `/admin` -> **Bookings** twice a week. If there are `0` bookings 2 days before a scheduled open study day, the Research and testing owner tests the live booking form end-to-end to confirm the form is not broken.
- Vercel deployment status: Check the Vercel dashboard (`charlotte-vdb/studyspot-gent-site`) after every merge to `main`. If the latest deployment status is `Error` (`1` failed build), do not promote it; revert the pull request immediately.

How to run, change and deploy the site safely:

- On your own computer: `docs/guides/local-setup.md`.
- Nothing different: follow `docs/guides/local-setup.md` with `.env.local` connected to the team Neon development database.
- A change reaches the live site through `main`. Never use Vercel's "Promote to Production": use Redeploy, and check that the build log shows `MIGRATIONS: verified committed migrations`.
- How a change goes live: A change to the code goes live through a branch and a pull request with its preview and its AI note. Its author waits for the starter's checks, reads what they say, and merges it into `main`.
- How we go back: To go back to the version before, open the merged pull request on GitHub (`https://github.com/charlotte-vdb/studyspot-gent-site/pulls?q=is%3Apr+is%3Amerged`) and choose **Revert**. It opens a new pull request that undoes the change: merge that revert pull request like any other, so its build and migration checks run, and Vercel puts the version before it live. A revert leaves the database as it is: a migration that has already run stays.
- What to do if the site is broken next Saturday (emergency playbook):
  1. Check `https://studyspot-gent-site.vercel.app/api/course-check?include=team&code=T25-95JR` and try opening `/admin` to see whether the site is down or only the booking form is failing.
  2. If a recent code change broke the site, go to GitHub -> **Pull requests** -> **Closed**, open the most recently merged pull request, click **Revert**, and merge the resulting revert pull request so Vercel automatically builds and deploys the previous working version (never use Vercel's Instant Rollback, because it skips the build).
  3. If the site still shows a database or 500 error without a recent code change, contact `charlotte-vdb` (account owner) to check the Vercel deployment logs and Neon database status in the Vercel dashboard and trigger a **Redeploy** on `main`.
