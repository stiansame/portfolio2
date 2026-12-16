# 💼 Portfolio 2

Multipage portfolio for the Noroff Frontend Development *Portfolio 2* assignment, upgrading Portfolio 1 with a JavaScript framework and a CSS framework.

The home page shows a teaser card for each featured project, and each card opens the project's own article page with images, links and a detailed description.

[Live website](https://stianrostad-portfolio2.netlify.app/) · [Repository](https://github.com/stiansame/portfolio2)

## 🛠️ Stack

[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![JavaScript](https://img.shields.io/badge/JavaScript-323330?style=for-the-badge&logo=javascript&logoColor=F7DF1E)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![React Router](https://img.shields.io/badge/React_Router-CA4245?style=for-the-badge&logo=reactrouter&logoColor=white)](https://reactrouter.com/)
[![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-0F172A?style=for-the-badge&logo=tailwindcss&logoColor=38BDF8)](https://tailwindcss.com/)
[![Vitest](https://img.shields.io/badge/Vitest-1B1B1F?style=for-the-badge&logo=vitest&logoColor=FCC72B)](https://vitest.dev/)
[![ESLint](https://img.shields.io/badge/ESLint-4B32C3?style=for-the-badge&logo=eslint&logoColor=white)](https://eslint.org/)
[![Netlify](https://img.shields.io/badge/Netlify-0F172A?style=for-the-badge&logo=netlify&logoColor=00C7B7)](https://www.netlify.com/)

All project content lives in one data file, so the teaser cards and the article pages always show the same information. There is no backend and no API key. Hosted on Netlify.

## 🚀 Run locally

Requires Node.js 24 or newer, and npm.

```sh
git clone https://github.com/stiansame/portfolio2.git
cd portfolio2
npm ci
npm run dev
```

Open the local URL printed by Vite.

## 📋 Commands

| Command           | Purpose                               |
| ----------------- | ------------------------------------- |
| `npm run dev`     | Start the development server          |
| `npm run build`   | Build the site into `dist/`           |
| `npm run preview` | Preview the production build locally  |
| `npm run lint`    | Check JavaScript and React code       |
| `npm test`        | Run the Vitest tests                  |

## 🧪 Automated tests

The tests use [Vitest](https://vitest.dev/guide/) and also run on every Netlify build, so a broken rule stops the deploy.

- `src/projects.test.js` checks the project data against the assignment limits: every teaser is 130 characters or fewer, every image is webp, png or jpeg and 200 KB or smaller, no required field is missing and every slug is unique. For each improvement it checks the GitHub commit link, and a project's before/after pair must have both screenshots within the size limit, alt text and a caption.
- `src/components/ContactForm.test.js` checks the contact form validation: valid input, an invalid e-mail address, and empty fields while typing versus on submit.
- `src/components/Tabs.test.js` checks the keyboard support of the tabs on the project page: Left and Right wrap around, Home and End go to the first and last tab.
- `src/components/Improvements.test.jsx` renders the "What I improved" list: every improvement gets its icon and a "Feedback" or "Own improvement" chip, the metric chip only shows when there is a metric, and the commit link shows the short hash.

## ✅ Verify locally

Run `npm run lint`, `npm test` and `npm run build`, then `npm run preview`. Open the printed preview URL to check the production build. Stop the server with `Ctrl+C`.

Check desktop and mobile widths in both light and dark mode:

1. Open the home page and check every teaser card: thumbnail, title and a teaser of at most two lines.
2. Open each card and check the article page: title, short description, share/copy link, image with caption, live site and README links opening in a new tab, and the main content.
3. Use Tab, Shift+Tab and Enter to reach every link and button, with a visible focus state.
4. Switch theme, refresh, and check that the choice is remembered.
5. Open an unknown URL and check the 404 page. Refresh an article page on the deployed site to verify routing.

## 🌐 Deployment

Netlify builds from `main`. The root `netlify.toml` sets Node.js 24, runs lint, tests and build, publishes `dist/` and handles direct links to React routes.

## ✨ Features

### Mandatory specifications

**Home page**

- [x] Teaser card for each project.
- [x] Project thumbnail (webp, png or jpeg, 200 KB or smaller).
- [x] Project title.
- [x] Short description of two lines, at most 120–130 characters.
- [x] The card links to the project's article page.

**Article pages (one per project)**

- [x] Article title, short description and share/copy link.
- [x] Article image with caption (webp, png or jpeg, 200 KB or smaller).
- [x] Link to the live site, opening in a new tab.
- [x] Link to the GitHub README, opening in a new tab.
- [x] Main content with a more detailed description.

**Technical requirements**

- [x] Multipage website.
- [x] Use a JavaScript framework only: React 19.
- [x] Use a CSS framework only: Tailwind CSS 4.
- [x] Deploy to a static host: Netlify.

**Documentation and delivery**

- [x] Update the personal GitHub profile page.
- [x] Update the README of each featured project.
- [x] Make at least one improvement to each featured project.
- [ ] Update the PDF reflection with project reflections and improvement commit links.
- [ ] Record a 5-minute video presentation.

### 🔔 The Bells & Whistles 🎵

✦ **Light and dark mode:** follows the system setting on the first visit and remembers the choice.  
✦ **Function documentation:** all project functions are described in the [Function reference](documentation/Function%20reference.md), including how they relate to one another.

## 📊 Quality check

Measured on the live site on 16 December 2026: the home page and all four project pages, in light and dark theme, on mobile and desktop.

| Check | Result (average of the five pages) |
| --- | --- |
| Lighthouse performance | 98.3 on mobile, 100 on desktop |
| Lighthouse accessibility, best practices and SEO | 100 |
| W3C validator | 0 errors |
| WAVE | 0 errors, 0 contrast errors |

The results for each page, and how they were measured, are in [Quality check](documentation/Quality%20check.md).

## 🎨 Design and resources

- [Style guide](https://www.figma.com/design/HwUlA0m9bsiMpKWEpDn0mF)
- [Sitemap and user flow](https://www.figma.com/board/FgHEXRTOsPqU19IT0YQivs)

The style guide file includes colours, typography, components and desktop/mobile page sketches.

## 📚 Documentation

- [Sources](documentation/Sources.md)
- [Function reference](documentation/Function%20reference.md)
- [Quality check](documentation/Quality%20check.md)
- [Notes on AI](documentation/Notes%20on%20AI.md)

## 📅 Project planning

[GitHub Project](https://github.com/users/stiansame/projects/10)

| View                                                                | Purpose                          |
| ------------------------------------------------------------------- | -------------------------------- |
| [Task List](https://github.com/users/stiansame/projects/10/views/2) | Tasks, priorities and milestones |
| [KanBan](https://github.com/users/stiansame/projects/10/views/1)    | Task status                      |
| [Timeline](https://github.com/users/stiansame/projects/10/views/3)  | Schedule and dates               |

## 📄 License

[GPL-3.0](LICENSE)
