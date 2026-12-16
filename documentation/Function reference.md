# Function reference

What every function in the project does and how they relate. Updated with every change.

Every function and component in `src/` has a JSDoc comment with a description, its parameters (for components, the props) and what it returns. This page sums those comments up and shows how the functions use each other; the JSDoc in the code is the detailed version.

## How they fit together

<pre><sub>main.jsx                sets light/dark theme before the first render (system setting if storage is blocked)
└── App                 routes
    └── Layout          shared frame for every page
        ├── Header      sticky top bar; bottom menu on mobile
        │   ├── ThemeToggle
        │   │   └── toggle
        │   └── GitHubLink
        ├── &lt;page&gt;      Home on "/", ProjectPage on "/projects/:slug", NotFound on any unknown URL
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
        │       ├── Tabs          "Description", "Before and after" and "What I improved"
        │       │   ├── handleKeyDown ── tabAfterKey
        │       │   └── tabId, panelId
        │       │   ├── Description   main text, tech list, and live site and README links when the project has no versions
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
            └── GitHubLink</sub></pre>

`styles.js` holds the shared classes: `buttonFilled`, `buttonOutline`, `buttonIcon`, `section`, and the type scale `pageTitle`, `sectionTitle` and `subtitle`.

`src/data/projects.js` holds all project content as one list (`projects`), with no functions. The teaser cards and the article pages read from it. A project can have `versions` (repository, graded and improved live site) and `improvements` (title, feedback, solution, commit link, before/after screenshots).

`src/data/measurements.js` reads the Lighthouse and WAVE results from `documentation/measurements/before.json` and, once it exists, `after.json`, so the numbers live in one place.

`src/projects.test.js` checks the project data against the brief's limits and checks that every project with `versions` has before measurements. `ContactForm.test.js` tests `invalidFields`, `Tabs.test.js` tests `tabAfterKey`, and `Improvements.test.jsx` renders `Improvements` to check the icons, chips and commit links.

## Functions

| Function | File | What it does | Uses | Used by |
| --- | --- | --- | --- | --- |
| <sub>`App`</sub> | <sub>[`App.jsx`](../src/App.jsx)</sub> | <sub>Maps URLs to pages inside `Layout`: `/` to `Home`, `/projects/:slug` to `ProjectPage`, everything else to `NotFound`.</sub> | <sub>`Layout`, `Home`, `ProjectPage`, `NotFound`</sub> | <sub>`main.jsx`</sub> |
| <sub>`Layout`</sub> | <sub>[`Layout.jsx`](../src/components/Layout.jsx)</sub> | <sub>Header, the current page (`<Outlet />`), footer and the floating links. Keeps the footer at the bottom on short pages, clips sideways overflow from the full-width carousel, and scrolls to the top when the page changes (unless the link has a #section).</sub> | <sub>`Header`, `Footer`, `FloatingLinks`</sub> | <sub>`App`</sub> |
| <sub>`Header`</sub> | <sub>[`Header.jsx`](../src/components/Header.jsx)</sub> | <sub>Sticky top bar with the name and theme toggle. On desktop it also holds "projects", "about" and a "get in touch" button. On mobile those links, followed by GitHub, move to a fixed bar at the bottom of the screen. Both menus render from the same `links` list.</sub> | <sub>`ThemeToggle`, `GitHubLink`, `buttonFilled`</sub> | <sub>`Layout`</sub> |
| <sub>`ThemeToggle`</sub> | <sub>[`ThemeToggle.jsx`](../src/components/ThemeToggle.jsx)</sub> | <sub>The slider from Portfolio 1: switches between light and dark mode and saves the choice in `localStorage` (`theme`). If storage is blocked, the theme still switches but is not remembered.</sub> | <sub>`toggle`</sub> | <sub>`Header`</sub> |
| <sub>`toggle`</sub> | <sub>[`ThemeToggle.jsx`](../src/components/ThemeToggle.jsx)</sub> | <sub>Switches between light and dark mode by toggling the `dark` class on `<html>`, and saves the choice in `localStorage`. If storage is blocked, the theme still switches but is not remembered.</sub> | <sub>–</sub> | <sub>`ThemeToggle`</sub> |
| <sub>`GitHubLink`</sub> | <sub>[`GitHubLink.jsx`](../src/components/GitHubLink.jsx)</sub> | <sub>Link with the GitHub mark as an inline SVG, opening in a new tab. Goes to the GitHub profile unless `href` is given; `label` sets the accessible name and `children` adds visible text after the mark. Takes `className`, so each place only sets the styling.</sub> | <sub>–</sub> | <sub>`Header`, `Home`, `FloatingLinks`, `Improvements`</sub> |
| <sub>`shortHash`</sub> | <sub>[`Improvements.jsx`](../src/components/Improvements.jsx)</sub> | <sub>Returns the first 7 characters of the hash at the end of a GitHub commit URL, for the "Commit 68647a8" links.</sub> | <sub>–</sub> | <sub>`Improvements`</sub> |
| <sub>`Footer`</sub> | <sub>[`Footer.jsx`](../src/components/Footer.jsx)</sub> | <sub>Copyright line with the assignment name and code. Extra bottom padding on mobile so the bottom menu does not cover it.</sub> | <sub>–</sub> | <sub>`Layout`</sub> |
| <sub>`FloatingLinks`</sub> | <sub>[`FloatingLinks.jsx`](../src/components/FloatingLinks.jsx)</sub> | <sub>GitHub link and back-to-top arrow, fixed in the bottom-right corner on desktop inside a nav labelled "Quick links"; hidden on mobile. The arrow is a plain `#` link.</sub> | <sub>`GitHubLink`, `buttonIcon`</sub> | <sub>`Layout`</sub> |
| <sub>`Home`</sub> | <sub>[`Home.jsx`](../src/pages/Home.jsx)</sub> | <sub>The home page: intro with Say hi, See my work and GitHub, then About me, the `ProjectCarousel` and Contact me. The hero has the `ProjectFan` beside the text. Scrolls to `#projects`, `#about` or `#contact` when arriving from another page.</sub> | <sub>`About`, `ContactForm`, `GitHubLink`, `ProjectFan`, `ProjectCarousel`, `buttonFilled`, `buttonOutline`, `buttonIcon`, `section`, `sectionTitle`</sub> | <sub>`App`</sub> |
| <sub>`ProjectFan`</sub> | <sub>[`ProjectFan.jsx`](../src/components/ProjectFan.jsx)</sub> | <sub>Hero visual: the project screenshots stacked like cards that float, fan out and get colour on hover. The whole stack links to `#projects`. Shown from tablet width up; hidden on mobile, where hover does not exist, and the lazy images are then not downloaded.</sub> | <sub>`projects`</sub> | <sub>`Home`</sub> |
| <sub>`ProjectCarousel`</sub> | <sub>[`ProjectCarousel.jsx`](../src/components/ProjectCarousel.jsx)</sub> | <sub>A full-width row of teaser cards (it breaks out of the page column) that snaps card by card. Below it: previous/next arrows around numbered segments (01–04). The segments fill up to the active card, clicking one scrolls to that card, and the arrows wrap around (next on 04 goes to 01, previous on 01 goes to 04). Extra right padding lets every card, also the last, scroll to the start position.</sub> | <sub>`ProjectCard`, `projects`, `projectNumber`, `handleScroll`, `show`, `arrowButton`</sub> | <sub>`Home`</sub> |
| <sub>`handleScroll`</sub> | <sub>[`ProjectCarousel.jsx`](../src/components/ProjectCarousel.jsx)</sub> | <sub>Works out which card is active from the scroll position (scroll distance divided by the distance between two cards).</sub> | <sub>–</sub> | <sub>`ProjectCarousel`</sub> |
| <sub>`show`</sub> | <sub>[`ProjectCarousel.jsx`](../src/components/ProjectCarousel.jsx)</sub> | <sub>Smooth-scrolls the row to card `i`.</sub> | <sub>–</sub> | <sub>`ProjectCarousel` (segment buttons)</sub> |
| <sub>`arrowButton`</sub> | <sub>[`ProjectCarousel.jsx`](../src/components/ProjectCarousel.jsx)</sub> | <sub>Draws the previous (step −1) or next (step 1) arrow. Clicking it shows the neighbouring card and wraps around from 04 to 01 and back.</sub> | <sub>`show`</sub> | <sub>`ProjectCarousel`</sub> |
| <sub>`ProjectCard`</sub> | <sub>[`ProjectCard.jsx`](../src/components/ProjectCard.jsx)</sub> | <sub>Teaser card for one project: image, title, teaser clamped to two lines and "Read more". The whole card is one link to `/projects/:slug`. The image is black and white until hover, and the active card always gets colour.</sub> | <sub>`project`, `active` (props)</sub> | <sub>`ProjectCarousel`</sub> |
| <sub>`About`</sub> | <sub>[`About.jsx`](../src/components/About.jsx)</sub> | <sub>About me: framed photo first (in colour, with a pulsing green "available" dot on the frame), the text beside it, and the tools and technologies below.</sub> | <sub>`section`, `sectionTitle`</sub> | <sub>`Home`</sub> |
| <sub>`ContactForm`</sub> | <sub>[`ContactForm.jsx`](../src/components/ContactForm.jsx)</sub> | <sub>Contact section with intro, e-mail link and the form: an error message under each invalid field, a status message under the buttons, honeypot, Send and Clear Form.</sub> | <sub>`invalidFields`, `handleSubmit`, `clear`, `buttonFilled`, `buttonOutline`, `section`, `sectionTitle`</sub> | <sub>`Home`</sub> |
| <sub>`invalidFields`</sub> | <sub>[`ContactForm.jsx`](../src/components/ContactForm.jsx)</sub> | <sub>Returns the fields that break their rule. With `onlyFilled`, empty fields are skipped, so leaving a field shows only real mistakes.</sub> | <sub>–</sub> | <sub>`ContactForm`, `handleSubmit`, `ContactForm.test.js`</sub> |
| <sub>`handleSubmit`</sub> | <sub>[`ContactForm.jsx`](../src/components/ContactForm.jsx)</sub> | <sub>Validates all fields, then posts the form to Netlify Forms and shows a success or failure message.</sub> | <sub>`invalidFields`</sub> | <sub>`ContactForm`</sub> |
| <sub>`clear`</sub> | <sub>[`ContactForm.jsx`](../src/components/ContactForm.jsx)</sub> | <sub>Empties the fields and removes errors and status.</sub> | <sub>–</sub> | <sub>`ContactForm`</sub> |
| <sub>`ProjectPage`</sub> | <sub>[`ProjectPage.jsx`](../src/pages/ProjectPage.jsx)</sub> | <sub>Article page for the project whose slug is in the URL: back link, course, title, summary and share button, then the main image with caption (or a before/after slider when the project has `beforeAfter`). Everything but the main image (or slider) sits in one centred column as wide as the text; the image uses the full width. Below that, up to three tabs: "Description" (always), "Before and after" (`versions` and "Measured results") and "What I improved" (`improvements`). Only parts the project has become tabs; when there is only the description, it is shown under its own heading. Sets its own page title and description. Unknown slug shows `NotFound`.</sub> | <sub>`projects`, `measurementsFor`, `usePageTitle`, `ShareButton`, `Description`, `Versions`, `Measurements`, `Improvements`, `Tabs`, `BeforeAfterSlider`, `NotFound`, `pageTitle`, `sectionTitle`</sub> | <sub>`App`</sub> |
| <sub>`ExternalLink`</sub> | <sub>[`ProjectPage.jsx`](../src/pages/ProjectPage.jsx)</sub> | <sub>Link that opens in a new tab with `rel="noopener noreferrer"` and says "(opens in new tab)" to screen readers.</sub> | <sub>–</sub> | <sub>`Description`, `Versions`</sub> |
| <sub>`Description`</sub> | <sub>[`ProjectPage.jsx`](../src/pages/ProjectPage.jsx)</sub> | <sub>The "Description" tab, always the first: the main text and the tech list. Projects without `versions` also get View live site and Read the README buttons here (new tab); the others link to their sites from "Before and after".</sub> | <sub>`ExternalLink`, `buttonFilled`, `buttonOutline`</sub> | <sub>`ProjectPage`</sub> |
| <sub>`Versions`</sub> | <sub>[`ProjectPage.jsx`](../src/pages/ProjectPage.jsx)</sub> | <sub>First part of the "Before and after" tab: a card for the graded version (live site and the code at the `innlevert` tag) and one for the improved version (live site and the repository), plus a link to GitHub's compare view of every change from `innlevert` to `main`.</sub> | <sub>`ExternalLink`</sub> | <sub>`ProjectPage`</sub> |
| <sub>`Improvements`</sub> | <sub>[`Improvements.jsx`](../src/components/Improvements.jsx)</sub> | <sub>The "What I improved" tab as a numbered timeline: an ordered list with a thin accent line and a number circle (`projectNumber`, hidden from screen readers) beside each card. The cards fill the text column; from `sm` the line and circles sit in the left margin outside it. Each card has an icon badge (Lucide line icon picked by `icon`, hidden from screen readers), the title with a source chip ("Feedback" or "Own improvement" from `source`) and a green metric chip when `metric` is set, the feedback ("Why" for own improvements), what I did and a link to the commit: the GitHub mark and "Commit" plus the short hash, named "Commit <hash> on GitHub: <title>" for screen readers.</sub> | <sub>`GitHubLink`, `shortHash`, `projectNumber`</sub> | <sub>`ProjectPage`</sub> |
| <sub>`Measurements`</sub> | <sub>[`ProjectPage.jsx`](../src/pages/ProjectPage.jsx)</sub> | <sub>"Measured results", in the "Before and after" tab: a table with one row per measured page and performance, accessibility, WAVE errors and contrast errors as before → after. The caption gives the number of Lighthouse runs from the data, in words (three when the data has none).</sub> | <sub>`beforeAfter`, `subtitle`</sub> | <sub>`ProjectPage`</sub> |
| <sub>`beforeAfter`</sub> | <sub>[`ProjectPage.jsx`](../src/pages/ProjectPage.jsx)</sub> | <sub>Formats one table cell: "68 → 81", or only the before value until the after value exists. A missing value shows as a dash.</sub> | <sub>–</sub> | <sub>`Measurements`</sub> |
| <sub>`measurementsFor`</sub> | <sub>[`measurements.js`](../src/data/measurements.js)</sub> | <sub>Returns the before/after rows for one project, one per measured page. `after` is null until that page is measured on the improved site.</sub> | <sub>`summarise`</sub> | <sub>`ProjectPage`, `projects.test.js`</sub> |
| <sub>`summarise`</sub> | <sub>[`measurements.js`](../src/data/measurements.js)</sub> | <sub>Picks the numbers the page shows from one raw measurement: Lighthouse median for performance and accessibility, WAVE errors and contrast errors, and the number of Lighthouse runs (3 when the data has none).</sub> | <sub>–</sub> | <sub>`measurementsFor`</sub> |
| <sub>`BeforeAfterSlider`</sub> | <sub>[`BeforeAfterSlider.jsx`](../src/components/BeforeAfterSlider.jsx)</sub> | <sub>Two screenshots on top of each other, with the before image cut off at the slider position. A transparent range input over the images drives it, so it works with mouse, touch and arrow keys and screen readers announce the value. Shows a focus outline when the slider has keyboard focus. `caption` replaces the default caption. Used once per project, in place of the main image.</sub> | <sub>–</sub> | <sub>`ProjectPage`</sub> |
| <sub>`Tabs`</sub> | <sub>[`Tabs.jsx`](../src/components/Tabs.jsx)</sub> | <sub>Accessible tabs (WAI-ARIA tabs pattern): a `tablist` of `tab` buttons with `aria-selected`, `aria-controls` and roving `tabindex`, and one `tabpanel` per tab labelled by its tab. The first tab is selected; Left/Right, Home and End move between tabs and select them.</sub> | <sub>`handleKeyDown`, `tabId`, `panelId`</sub> | <sub>`ProjectPage`</sub> |
| <sub>`handleKeyDown`</sub> | <sub>[`Tabs.jsx`](../src/components/Tabs.jsx)</sub> | <sub>Handles a key press on the tab list: selects and focuses the tab `tabAfterKey` returns, and does nothing for other keys.</sub> | <sub>`tabAfterKey`</sub> | <sub>`Tabs`</sub> |
| <sub>`tabAfterKey`</sub> | <sub>[`Tabs.jsx`](../src/components/Tabs.jsx)</sub> | <sub>Returns the tab a key moves to: Left/Right wrap around, Home and End go to the first and last, any other key gives null.</sub> | <sub>–</sub> | <sub>`handleKeyDown`, `Tabs.test.js`</sub> |
| <sub>`tabId`, `panelId`</sub> | <sub>[`Tabs.jsx`](../src/components/Tabs.jsx)</sub> | <sub>Build page-unique ids for a tab button and its panel from `useId`, so `aria-controls` and `aria-labelledby` can point at each other.</sub> | <sub>–</sub> | <sub>`Tabs`</sub> |
| <sub>`ShareButton`</sub> | <sub>[`ShareButton.jsx`](../src/components/ShareButton.jsx)</sub> | <sub>Share / copy link button with a status message read out by screen readers.</sub> | <sub>`share`</sub> | <sub>`ProjectPage`</sub> |
| <sub>`share`</sub> | <sub>[`ShareButton.jsx`](../src/components/ShareButton.jsx)</sub> | <sub>Opens the phone's share menu when there is one; otherwise copies the page URL and shows "Link copied", or a hint to copy the address bar if the browser blocks the clipboard.</sub> | <sub>–</sub> | <sub>`ShareButton`</sub> |
| <sub>`NotFound`</sub> | <sub>[`NotFound.jsx`](../src/pages/NotFound.jsx)</sub> | <sub>404 page: a big 404 whose digits drop in (the 0 keeps tilting), a short message, a terminal box that types out `cd`, the error and `ls projects`, links to every project and a button home. Animations stop under reduced motion; screen readers get the full terminal text at once.</sub> | <sub>`useTyping`, `usePageTitle`, `projects`, `projectNumber`, `buttonOutline`</sub> | <sub>`App`, `ProjectPage`</sub> |
| <sub>`useTyping`</sub> | <sub>[`NotFound.jsx`](../src/pages/NotFound.jsx)</sub> | <sub>Hook that returns a text typed out like a terminal: commands (lines starting with `$`) one character at a time, output lines whole. Takes about 2.5 seconds. Shows all of it at once when the visitor prefers reduced motion.</sub> | <sub>–</sub> | <sub>`NotFound`</sub> |
| <sub>`usePageTitle`</sub> | <sub>[`usePageTitle.js`](../src/usePageTitle.js)</sub> | <sub>Hook that sets the browser tab title while a page is shown and puts the previous one back when it closes. Used instead of a `<title>` element, which React would add next to the one in `index.html` (two titles is invalid HTML).</sub> | <sub>–</sub> | <sub>`ProjectPage`, `NotFound`</sub> |
| <sub>`projectNumber`</sub> | <sub>[`projects.js`](../src/data/projects.js)</sub> | <sub>Two-digit project number for a list position: 0 → "01".</sub> | <sub>–</sub> | <sub>`ProjectCarousel`, `NotFound`, `Improvements`</sub> |
