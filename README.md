# StackPath

A free React + TypeScript learning site for full stack development. The site runs as a static web application. It needs no API key, database or paid service. Lessons, practice questions and example code ship in the build. Video playback and external documentation need internet access.

## Publish on Netlify

For a manual upload, extract StackPath-Netlify.zip. Drag the folder containing index.html, assets and _redirects to [Netlify Drop](https://app.netlify.com/drop). The existing dist folder in this project is the same deployable output. Do not use the source ZIP for a static upload.

For Git deployment, connect the repository in Netlify and keep the root as the base directory. The included netlify.toml sets Node 24, the build command `npm run build` and publish folder `dist`. The SPA fallback is present in both netlify.toml and public/_redirects so that direct navigation works on a build or a manual upload.

Test a new deployment by refreshing /learn/html/html-1 and /games/sql. Open /playground and run JavaScript, SQL and MongoDB examples. The host must serve .wasm files correctly.

A sitemap is generated during a build when Netlify supplies URL or when you set SITE_URL to the public HTTPS origin before building. The manual archive does not guess a domain. See [Netlify deployment options](https://docs.netlify.com/deploy/create-deploys/).

## Local setup

Use Node 24 and npm. Run these commands in PowerShell in the project folder.

```powershell
npm.cmd ci
npm.cmd run dev
```

Use the printed local URL. To preview the production build, run these commands.

```powershell
npm.cmd run build
npm.cmd run preview
```

The site uses ES modules and browser workers. Do not open index.html using file URLs. After making changes, run `npm.cmd run package` to build and create the source and deployment archives with integrity checks.

## Verify

Run `npm.cmd test` on a computer with Google Chrome installed. The site itself does not need Chrome specifically. Browser tests use Playwright Core with Chrome in headless mode. The tests use local ports 4219 and 4321. The workshop checks launch temporary local Express servers on port 3000.

- scripts/content.mjs checks all 241 source questions, the two separate JavaScript 40 entries, English, Hindi, Roman Hindi, examples, stable IDs and 100 reference solutions.
- scripts/test.mjs tests localized answers in the browser, navigation, saved progress, quiz and drill interactions, code execution, timeout handling, reference cases, project previews, a ZIP download and responsive routes.
- scripts/games.mjs plays all 50 game levels and checks the XP total.
- scripts/workshops.mjs builds the 19 React workshops, exercises 13 local CRUD APIs with JSON storage and verifies the separate local session workshop.
- scripts/view.mjs captures desktop and phone screenshots of the latest dist build.

## Content and learning tools

The 241 original questions are available under Interview Prep → FULL STACK.txt. The original is preserved in content/original.txt. Its original numbering is kept for reference. The course order is separate from the source order.

- Each row in content/html.txt, css.txt, javascript.txt, react.txt and backend.txt contains title, English explanation, Hindi explanation and example separated by vertical bars. Keep source order intact. The middleware types row is an additional lesson in backend.txt.
- content/questions-hi.txt contains Hindi versions of the original questions in the original order. Hinglish uses the Hindi text with a technical glossary and Roman conversion in src/roman.js. Review local spelling when adding content.
- Add extra topics in content/extra.txt using group, title, English, Hindi and example. Use stable titles because generated IDs are saved for progress.
- src/core.tsx defines module order, language selection and progress. src/Study.tsx contains roadmap, diagram sequences, interview practice, saved items and planning. src/labs.tsx has guided exercises for each course.
- src/Library.tsx holds the video IDs and documentation links. YouTube availability, ads, captions and embedding permissions can change. Playlist search links are labeled separately.
- src/projects.ts holds bilingual project briefs and sample previews. src/kits.ts builds the downloaded local workshops. Beginner projects include a browser example. Projects 11–30 include a separate workshop directory with setup instructions.
- content/problems.txt contains trusted, author-written JavaScript reference expressions for building expected results. Only commit reviewed source. The grader runs learner code separately in QuickJS.
- After editing data, restart the dev server or rerun the build. Generated bank.json and problems.json are overwritten by scripts/content.mjs.

The interview bank combines direct questions with example-identification prompts. Multiple quiz modes are derived from the lesson bank. The 100 coding tasks and 15 extra quiz drills are separate. A matching score means the submitted function passed the provided sample suite. It is not a formal proof.

## Scope

Progress, notes and preferences are browser-local. Settings exports and imports progress JSON. Saved playground versions use IndexedDB and are separate from progress exports. Browser cleanup or a change of domain can make local data unavailable. No accounts or device synchronization are provided.

HTML and CSS share a sandboxed preview. JavaScript uses a separate QuickJS worker with no browser DOM, timer or network APIs. The SQL lab uses SQLite in memory with a fresh sample dataset per run. The MongoDB lab supports JSON filters and aggregation using mingo. Neither connects to a hosted database. Server-specific examples must run in their intended local environment.

The project library contains guided implementations and workshop starters. Course projects such as e-commerce and appointment scheduling require further work for real customers. The optional database adapters in the ZIPs are intended for empty practice databases. Use only fictional data. The local examples have no production access control and should stay on localhost. They are separate from the Netlify-ready learning website.

Reference material for backend topics includes the [OWASP REST Security Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/REST_Security_Cheat_Sheet.html) and [OWASP Password Storage Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html).
