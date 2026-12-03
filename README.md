# Course Load Planner

CIT-U CPE course planner built with Next.js (App Router), React, TypeScript and Tailwind CSS.
Needs Node.js 18.18 or newer.

## Run it
```bash
npm install
npm run dev
```
Open http://localhost:3000

Check a production build before deploying: `npm run build` then `npm start`.

## Files that matter for the exam
| File | Role |
|---|---|
| `src/app/courses/page.tsx` | Server Component: course objects, `.map()`, keys, props |
| `src/components/CourseCard.tsx` | Client Component: typed props, `useState(false)`, ternary label |
<<<<<<< HEAD
| `src/components/LoadPlanner.tsx` | Client Component: enrolled-units total and course search (personal features) |
=======
| `src/components/LoadPlanner.tsx` | Client Component: enrolled-units total (personal feature) |
>>>>>>> 9e3d795e34e5727d960c5c86bbc99444ab70ea66
| `src/components/ThemeToggle.tsx` | Client Component: light/dark mode button (saved in the browser) |
| `src/app/layout.tsx` | Applies the saved or device theme before the page paints |
| `src/app/page.tsx` | Makes the root URL open the planner |
| `next.config.ts` | Only changes anything for GitHub Pages |

## Deploy (pick one)

**Vercel (simplest)**
1. Push this folder to a GitHub repo.
2. vercel.com > Add New > Project > import the repo > Deploy.
3. Copy the `https://<name>.vercel.app` URL into your PDF.

**GitHub Pages**
1. Build with a static export. macOS/Linux:
   `DEPLOY_TARGET=gh-pages REPO_NAME=<your-repo-name> npm run build`
   Windows PowerShell:
   `$env:DEPLOY_TARGET="gh-pages"; $env:REPO_NAME="<your-repo-name>"; npm run build`
2. Publish the generated `out/` folder (GitHub Actions Pages workflow or a `gh-pages` branch).
3. Your URL is `https://<username>.github.io/<your-repo-name>/`

## Test on the live site (private window, no login)
- [ ] Page opens with no login and styles are applied
- [ ] Each of the four cards enrolls and drops independently
- [ ] Unit total updates (CPEPE361 + CPE463 = 7 of 12)
<<<<<<< HEAD
- [ ] Search box filters the cards (try `arch`, `CPE`, and a word that matches nothing); enrolled cards keep their state after clearing the search
- [ ] Greeting shows "Greetings! Denver James"
=======
>>>>>>> 9e3d795e34e5727d960c5c86bbc99444ab70ea66
- [ ] Dark mode button switches the theme and it is still there after a refresh
- [ ] Phone (~375px) and desktop: no horizontal scrolling, buttons easy to tap
