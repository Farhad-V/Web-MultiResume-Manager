# MultiResume Manager interactive prototype

Open [the live interactive prototype](https://farhad-v.github.io/Web-MultiResume-Manager/) or open `index.html` in a modern browser from this directory. The prototype starts at **sign in**, uses the application’s light/dark palette and source-derived layout, and works offline without an account, backend or installation.

![Sign-in screen with sample accounts](login.webp)

Select a fictional owner or administrator and sign in with the prefilled sample password, initially `demo`. Explore the inactive account for a validation state. Use **Reset demo** to restore the initial fixture data. All edits, passwords, accounts and access decisions are simulated and reset on reload. Never enter real personal data or credentials.

## Screen and interaction coverage

| Application route / view | Interactive prototype |
| --- | --- |
| `/`, `/login`, `/dashboard`, `/logout` | Sign-in, sample role-based dashboard routing, validation and sign-out |
| `/forgot-password`, `/reset-password/{token}`, `/verify-email`, `/confirm-password` | Locally simulated recovery, verification and confirmation; no emails or real tokens |
| `/user/dashboard` | Owner statistics and recent records; derived from the session’s sample state |
| `/user/resumes`, `/user/resumes/create`, `/user/resumes/{resume}/edit` | Search/filter, create/edit/delete, seven repeatable sections, personal information, appearance and display settings |
| `/user/resumes/{resume}/password` | Sample deep link, password/visibility and download settings; edited data remains session-only |
| `/profile` | Edit profile, sample password update and account deletion |
| `/admin/dashboard`, `/admin/users`, `/admin/users/create`, `/admin/users/{user}/edit` | Admin statistics, account list/filter, create/edit, activation/deactivation and deletion |
| `/admin/resumes`, `/admin/resumes/{resume}` | Across-owner list/filter, resume detail and sample deletion |
| `/resume/{publicLink}`, `/resume/{publicLink}/view` | Public, protected and inactive resume examples, full fictional content and simulated password check |
| Public download and private file routes | Download controls reflect sample settings; browser print preview is a fictional example, not Laravel-generated/uploaded PDF or private file access |
| Public registration | Intentionally absent; disabled in the actual application |

Four AI-generated portrait photographs are fictional visual assets, not likenesses of the named people. All organizations, examples, records and qualifications in the demo are fictional. The initial data consists of four sample accounts and five resumes (three belonging to the default owner).

| Owner dashboard | Administration dashboard |
| --- | --- |
| ![Owner dashboard](owner-dashboard.webp) | ![Administration dashboard](admin-dashboard.webp) |

## Verification

Run the offline browser smoke suite and regenerate the lightweight WebP screenshots:

```sh
python -m pip install playwright pillow
python -m playwright install chromium
python docs/prototype/verify.py
```

Set `CHROMIUM_EXECUTABLE` if using a compatible preinstalled Chromium. The suite exercises owner/admin/visitor journeys, input validation, recovery, repeatable resume inputs, account and resume CRUD, public access, simulated PDF controls, reset, light/dark themes and narrow viewports. It observes browser errors, failed resource loads and external requests. See [the project README](../../README.md) for actual Laravel application evidence. This static prototype does not implement the Laravel authorization, persistent database, mail, generated/uploaded PDF delivery, production access controls or complete backend behavior.
