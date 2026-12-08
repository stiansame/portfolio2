# Function reference

What every function in the project does and how they relate. Updated with every change.

## How they fit together

```text
main.jsx                sets light/dark theme before the first render (system setting if storage is blocked)
└── App                 routes
    └── Layout          shared frame for every page
        ├── Header      sticky top bar; bottom menu on mobile
        │   ├── ThemeToggle
        │   └── GitHubLink
        ├── <page>      Home on "/", ProjectPage on "/projects/:slug", NotFound on any unknown URL
        │   └── Home
        │       ├── GitHubLink
        │       ├── ProjectFan    hero: project screenshots as a fan of cards
        │       ├── ProjectCarousel
        │       │   ├── handleScroll, show, arrowButton
        │       │   └── ProjectCard  one per item in data/projects.js
        │       ├── About
        │       └── ContactForm
        │           ├── invalidFields
        │           ├── handleSubmit ── invalidFields, Netlify Forms
        │           └── clear
        │   └── ProjectPage
        │       ├── usePageTitle
        │       ├── ExternalLink  live site, README, version and commit links
        │       ├── BeforeAfterSlider  in place of the main image when the project has a beforeAfter pair
        │       ├── Tabs          "Before and after" and "What I improved" (tabAfterKey for the keys)
        │       │   ├── Versions      graded and improved version, compare link
        │       │   ├── Measurements  Lighthouse and WAVE before → after
        │       │   │   ├── measurementsFor ── summarise   (data/measurements.js)
        │       │   │   └── beforeAfter
        │       │   └── Improvements  numbered timeline of cards: icon, source and metric chips, feedback, what I did and the commit (GitHubLink, shortHash)
        │       ├── ShareButton
        │       │   └── share
        │       └── NotFound  when the slug is unknown (also any unknown URL)
        │           ├── useTyping
        │           └── usePageTitle
        ├── Footer
        └── FloatingLinks
            └── GitHubLink
```

`styles.js` holds the shared classes: `buttonFilled`, `buttonOutline`, `buttonIcon`, `section`, and the type scale `pageTitle`, `sectionTitle` and `subtitle`.

`src/data/projects.js` holds all project content as one list (`projects`), with no functions. The teaser cards and the article pages read from it. A project can have `versions` (repository, graded and improved live site) and `improvements` (title, feedback, solution, commit link, before/after screenshots).

`src/data/measurements.js` reads the Lighthouse and WAVE results from `documentation/measurements/before.json` and, once it exists, `after.json`, so the numbers live in one place.

`src/projects.test.js` checks the project data against the brief's limits and checks that every project with `versions` has before measurements. `ContactForm.test.js` tests `invalidFields`, `Tabs.test.js` tests `tabAfterKey`, and `Improvements.test.jsx` renders `Improvements` to check the icons, chips and commit links.

## Functions

| Function | File | What it does | Uses | Used by |
| --- | --- | --- | --- | --- |
| `App` | `src/App.jsx` | Maps URLs to pages inside `Layout`: `/` to `Home`, `/projects/:slug` to `ProjectPage`, everything else to `NotFound`. | `Layout`, `Home`, `ProjectPage`, `NotFound` | `main.jsx` |
| `Layout` | `src/components/Layout.jsx` | Header, the current page (`<Outlet />`), footer and the floating links. Keeps the footer at the bottom on short pages, clips sideways overflow from the full-width carousel, and scrolls to the top when the page changes (unless the link has a #section). | `Header`, `Footer`, `FloatingLinks` | `App` |
| `Header` | `src/components/Header.jsx` | Sticky top bar with the name and theme toggle. On desktop it also holds "projects", "about" and a "get in touch" button. On mobile those links, followed by GitHub, move to a fixed bar at the bottom of the screen. Both menus render from the same `links` list. | `ThemeToggle`, `GitHubLink`, `buttonFilled` | `Layout` |
| `ThemeToggle` | `src/components/ThemeToggle.jsx` | The slider from Portfolio 1: switches between light and dark mode and saves the choice in `localStorage` (`theme`). If storage is blocked, the theme still switches but is not remembered. | – | `Header` |
| `GitHubLink` | `src/components/GitHubLink.jsx` | Link with the GitHub mark as an inline SVG, opening in a new tab. Goes to the GitHub profile unless `href` is given; `label` sets the accessible name and `children` adds visible text after the mark. Takes `className`, so each place only sets the styling. | – | `Header`, `Home`, `FloatingLinks`, `Improvements` |
| `shortHash` | `src/components/Improvements.jsx` | Returns the first 7 characters of the hash at the end of a GitHub commit URL, for the "Commit 68647a8" links. | – | `Improvements` |
| `Footer` | `src/components/Footer.jsx` | Copyright line with the assignment name and code. Extra bottom padding on mobile so the bottom menu does not cover it. | – | `Layout` |
| `FloatingLinks` | `src/components/FloatingLinks.jsx` | GitHub link and back-to-top arrow, fixed in the bottom-right corner on desktop; hidden on mobile. The arrow is a plain `#` link. | `GitHubLink`, `buttonIcon` | `Layout` |
| `Home` | `src/pages/Home.jsx` | The home page: intro with Say hi, See my work and GitHub, then About me, the `ProjectCarousel` and Contact me. The hero has the `ProjectFan` beside the text. Scrolls to `#projects`, `#about` or `#contact` when arriving from another page. | `About`, `ContactForm`, `GitHubLink`, `ProjectFan`, `ProjectCarousel`, `buttonFilled`, `buttonOutline`, `buttonIcon`, `section`, `sectionTitle` | `App` |
| `ProjectFan` | `src/components/ProjectFan.jsx` | Hero visual: the project screenshots stacked like cards that float, fan out and get colour on hover. The whole stack links to `#projects`. Shown from tablet width up; hidden on mobile, where hover does not exist, and the lazy images are then not downloaded. | `projects` | `Home` |
| `ProjectCarousel` | `src/components/ProjectCarousel.jsx` | A full-width row of teaser cards (it breaks out of the page column) that snaps card by card. Below it: previous/next arrows around numbered segments (01–04). The segments fill up to the active card, clicking one scrolls to that card, and the arrows wrap around (next on 04 goes to 01, previous on 01 goes to 04). Extra right padding lets every card, also the last, scroll to the start position. | `ProjectCard`, `projects`, `projectNumber`, `handleScroll`, `show`, `arrowButton` | `Home` |
| `handleScroll` | `src/components/ProjectCarousel.jsx` | Works out which card is active from the scroll position (scroll distance divided by the distance between two cards). | – | `ProjectCarousel` |
| `show` | `src/components/ProjectCarousel.jsx` | Smooth-scrolls the row to card `i`. | – | `ProjectCarousel` (segment buttons) |
| `arrowButton` | `src/components/ProjectCarousel.jsx` | Draws the previous (step −1) or next (step 1) arrow. Clicking it shows the neighbouring card and wraps around from 04 to 01 and back. | `show` | `ProjectCarousel` |
| `ProjectCard` | `src/components/ProjectCard.jsx` | Teaser card for one project: image, title, teaser clamped to two lines and "Read more". The whole card is one link to `/projects/:slug`. The image is black and white until hover, and the active card always gets colour. | `project`, `active` (props) | `ProjectCarousel` |
| `About` | `src/components/About.jsx` | About me: framed photo first (black and white until hover, pulsing green "available" dot on the frame), the text beside it, and the tools and technologies below. | `section`, `sectionTitle` | `Home` |
| `ContactForm` | `src/components/ContactForm.jsx` | Contact section with intro, e-mail link and the form: an error message under each invalid field, a status message under the buttons, honeypot, Send and Clear Form. | `invalidFields`, `handleSubmit`, `clear`, `buttonFilled`, `buttonOutline`, `section`, `sectionTitle` | `Home` |
| `invalidFields` | `src/components/ContactForm.jsx` | Returns the fields that break their rule. With `onlyFilled`, empty fields are skipped, so leaving a field shows only real mistakes. | – | `ContactForm`, `handleSubmit`, `ContactForm.test.js` |
| `handleSubmit` | `src/components/ContactForm.jsx` | Validates all fields, then posts the form to Netlify Forms and shows a success or failure message. | `invalidFields` | `ContactForm` |
| `clear` | `src/components/ContactForm.jsx` | Empties the fields and removes errors and status. | – | `ContactForm` |
| `ProjectPage` | `src/pages/ProjectPage.jsx` | Article page for the project whose slug is in the URL: back link, course, title, summary, share button, the main image with caption (or a before/after slider when the project has `beforeAfter`), live site and README links (new tab), tech list and main text, all always visible. Everything but the main image (or slider) sits in one centred column as wide as the text; the image uses the full width. Below that, two tabs: "Before and after" (`versions` and "Measured results") and "What I improved" (`improvements`). Only parts the project has become tabs; a single part is shown under its own heading, and a project with none shows neither. Sets its own page title and description. Unknown slug shows `NotFound`. | `projects`, `measurementsFor`, `usePageTitle`, `ShareButton`, `ExternalLink`, `Versions`, `Measurements`, `Improvements`, `Tabs`, `BeforeAfterSlider`, `NotFound`, `buttonFilled`, `buttonOutline`, `sectionTitle` | `App` |
| `ExternalLink` | `src/pages/ProjectPage.jsx` | Link that opens in a new tab with `rel="noopener noreferrer"` and says "(opens in new tab)" to screen readers. | – | `ProjectPage` |
| `Versions` | `src/pages/ProjectPage.jsx` | First part of the "Before and after" tab: a card for the graded version (live site and the code at the `innlevert` tag) and one for the improved version (live site and the repository), plus a link to GitHub's compare view of every change from `innlevert` to `main`. | `ExternalLink` | `ProjectPage` |
| `Improvements` | `src/components/Improvements.jsx` | The "What I improved" tab as a numbered timeline: an ordered list with a thin accent line and a number circle (`projectNumber`, hidden from screen readers) beside each card. The cards fill the text column; from `sm` the line and circles sit in the left margin outside it. Each card has an icon badge (Lucide line icon picked by `icon`, hidden from screen readers), the title with a source chip ("Feedback" or "Own improvement" from `source`) and a green metric chip when `metric` is set, the feedback ("Why" for own improvements), what I did and a link to the commit: the GitHub mark and "Commit" plus the short hash, named "Commit <hash> on GitHub: <title>" for screen readers. | `GitHubLink`, `shortHash`, `projectNumber` | `ProjectPage` |
| `Measurements` | `src/pages/ProjectPage.jsx` | "Measured results", in the "Before and after" tab: a table with one row per measured page and performance, accessibility, WAVE errors and contrast errors as before → after. | `beforeAfter`, `subtitle` | `ProjectPage` |
| `beforeAfter` | `src/pages/ProjectPage.jsx` | Formats one table cell: "68 → 81", or only the before value until the after value exists. A missing value shows as a dash. | – | `Measurements` |
| `measurementsFor` | `src/data/measurements.js` | Returns the before/after rows for one project, one per measured page. `after` is null until that page is measured on the improved site. | `summarise` | `ProjectPage`, `projects.test.js` |
| `summarise` | `src/data/measurements.js` | Picks the numbers the page shows from one raw measurement: Lighthouse median for performance and accessibility, and WAVE errors and contrast errors. | – | `measurementsFor` |
| `BeforeAfterSlider` | `src/components/BeforeAfterSlider.jsx` | Two screenshots on top of each other, with the before image cut off at the slider position. A transparent range input over the images drives it, so it works with mouse, touch and arrow keys and screen readers announce the value. Shows a focus outline when the slider has keyboard focus. `caption` replaces the default caption. Used once per project, in place of the main image. | – | `ProjectPage` |
| `Tabs` | `src/components/Tabs.jsx` | Accessible tabs (WAI-ARIA tabs pattern): a `tablist` of `tab` buttons with `aria-selected`, `aria-controls` and roving `tabindex`, and one `tabpanel` per tab labelled by its tab. The first tab is selected; Left/Right, Home and End move between tabs and select them. | `tabAfterKey` | `ProjectPage` |
| `tabAfterKey` | `src/components/Tabs.jsx` | Returns the tab a key moves to: Left/Right wrap around, Home and End go to the first and last, any other key gives null. | – | `Tabs`, `Tabs.test.js` |
| `ShareButton` | `src/components/ShareButton.jsx` | Share / copy link button with a status message read out by screen readers. | `share` | `ProjectPage` |
| `share` | `src/components/ShareButton.jsx` | Opens the phone's share menu when there is one; otherwise copies the page URL and shows "Link copied", or a hint to copy the address bar if the browser blocks the clipboard. | – | `ShareButton` |
| `NotFound` | `src/pages/NotFound.jsx` | 404 page: a big 404 whose digits drop in (the 0 keeps tilting), a short message, a terminal box that types out `cd`, the error and `ls projects`, links to every project and a button home. Animations stop under reduced motion; screen readers get the full terminal text at once. | `useTyping`, `usePageTitle`, `projects`, `projectNumber`, `buttonOutline` | `App`, `ProjectPage` |
| `useTyping` | `src/pages/NotFound.jsx` | Hook that returns a text typed out one character at a time, pausing at line ends. Shows all of it at once when the visitor prefers reduced motion. | – | `NotFound` |
| `usePageTitle` | `src/usePageTitle.js` | Hook that sets the browser tab title while a page is shown and puts the previous one back when it closes. Used instead of a `<title>` element, which React would add next to the one in `index.html` (two titles is invalid HTML). | – | `ProjectPage`, `NotFound` |
| `projectNumber` | `src/data/projects.js` | Two-digit project number for a list position: 0 → "01". | – | `ProjectCarousel`, `NotFound`, `Improvements` |
