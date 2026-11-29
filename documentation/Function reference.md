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
        │       ├── ProjectCarousel
        │       │   ├── handleScroll, show, arrowButton, number
        │       │   └── ProjectCard  one per item in data/projects.js
        │       ├── About
        │       └── ContactForm
        │           ├── invalidFields
        │           ├── handleSubmit ── invalidFields, Netlify Forms
        │           └── clear
        │   └── ProjectPage
        │       ├── ExternalLink  live site, README and commit links
        │       ├── ShareButton
        │       │   └── share
        │       └── NotFound  when the slug is unknown
        ├── Footer
        └── FloatingLinks
            └── GitHubLink
```

`styles.js` holds the shared classes: `buttonFilled`, `buttonOutline`, `buttonIcon`, `section` and `sectionTitle`.

`src/data/projects.js` holds all project content as one list (`projects`), with no functions. The teaser cards and the article pages read from it. `src/projects.test.js` checks it against the brief's limits, and `ContactForm.test.js` tests `invalidFields`.

## Functions

| Function | File | What it does | Uses | Used by |
| --- | --- | --- | --- | --- |
| `App` | `src/App.jsx` | Maps URLs to pages inside `Layout`: `/` to `Home`, `/projects/:slug` to `ProjectPage`, everything else to `NotFound`. | `Layout`, `Home`, `ProjectPage`, `NotFound` | `main.jsx` |
| `Layout` | `src/components/Layout.jsx` | Header, the current page (`<Outlet />`), footer and the floating links. Keeps the footer at the bottom on short pages, clips sideways overflow from the full-width carousel, and scrolls to the top when the page changes (unless the link has a #section). | `Header`, `Footer`, `FloatingLinks` | `App` |
| `Header` | `src/components/Header.jsx` | Sticky top bar with the name and theme toggle. On desktop it also holds "projects", "about" and a "get in touch" button. On mobile those links, followed by GitHub, move to a fixed bar at the bottom of the screen. Both menus render from the same `links` list. | `ThemeToggle`, `GitHubLink`, `buttonFilled` | `Layout` |
| `ThemeToggle` | `src/components/ThemeToggle.jsx` | The slider from Portfolio 1: switches between light and dark mode and saves the choice in `localStorage` (`theme`). If storage is blocked, the theme still switches but is not remembered. | – | `Header` |
| `GitHubLink` | `src/components/GitHubLink.jsx` | Link to the GitHub profile (new tab, screen-reader label) with the GitHub mark as an inline SVG. Takes `className`, so each place only sets the styling. | – | `Header`, `Home`, `FloatingLinks` |
| `Footer` | `src/components/Footer.jsx` | Copyright line with the assignment name and code. Extra bottom padding on mobile so the bottom menu does not cover it. | – | `Layout` |
| `FloatingLinks` | `src/components/FloatingLinks.jsx` | GitHub link and back-to-top arrow, fixed in the bottom-right corner on desktop; hidden on mobile. The arrow is a plain `#` link. | `GitHubLink`, `buttonIcon` | `Layout` |
| `Home` | `src/pages/Home.jsx` | The home page: intro with Say hi, See my work and GitHub, then the `ProjectCarousel`, About me and Contact me. Scrolls to `#projects`, `#about` or `#contact` when arriving from another page. | `About`, `ContactForm`, `GitHubLink`, `ProjectCarousel`, `buttonFilled`, `buttonOutline`, `buttonIcon`, `section`, `sectionTitle` | `App` |
| `ProjectCarousel` | `src/components/ProjectCarousel.jsx` | A full-width row of teaser cards (it breaks out of the page column) that snaps card by card. Below it: previous/next arrows around numbered segments (01–04). The segments fill up to the active card, clicking one scrolls to that card, and the arrows wrap around (next on 04 goes to 01, previous on 01 goes to 04). Extra right padding lets every card, also the last, scroll to the start position. | `ProjectCard`, `projects`, `handleScroll`, `show`, `arrowButton`, `number` | `Home` |
| `handleScroll` | `src/components/ProjectCarousel.jsx` | Works out which card is active from the scroll position (scroll distance divided by the distance between two cards). | – | `ProjectCarousel` |
| `show` | `src/components/ProjectCarousel.jsx` | Smooth-scrolls the row to card `i`. | – | `ProjectCarousel` (segment buttons) |
| `arrowButton` | `src/components/ProjectCarousel.jsx` | Draws the previous (step −1) or next (step 1) arrow. Clicking it shows the neighbouring card and wraps around from 04 to 01 and back. | `show` | `ProjectCarousel` |
| `number` | `src/components/ProjectCarousel.jsx` | Formats an index as a two-digit project number: 0 → "01". | – | `ProjectCarousel` |
| `ProjectCard` | `src/components/ProjectCard.jsx` | Teaser card for one project: image, title, teaser clamped to two lines and "Read more". The whole card is one link to `/projects/:slug`. The image is black and white until hover, and the active card always gets colour. | `project`, `active` (props) | `ProjectCarousel` |
| `About` | `src/components/About.jsx` | About me text and the list of tools and technologies. | `section`, `sectionTitle` | `Home` |
| `ContactForm` | `src/components/ContactForm.jsx` | Contact section with intro, e-mail link and the form: an error message under each invalid field, a status message under the buttons, honeypot, Send and Clear Form. | `invalidFields`, `handleSubmit`, `clear`, `buttonFilled`, `buttonOutline`, `section`, `sectionTitle` | `Home` |
| `invalidFields` | `src/components/ContactForm.jsx` | Returns the fields that break their rule. With `onlyFilled`, empty fields are skipped, so leaving a field shows only real mistakes. | – | `ContactForm`, `handleSubmit`, `ContactForm.test.js` |
| `handleSubmit` | `src/components/ContactForm.jsx` | Validates all fields, then posts the form to Netlify Forms and shows a success or failure message. | `invalidFields` | `ContactForm` |
| `clear` | `src/components/ContactForm.jsx` | Empties the fields and removes errors and status. | – | `ContactForm` |
| `ProjectPage` | `src/pages/ProjectPage.jsx` | Article page for the project whose slug is in the URL: back link, course, title, summary, share button, image with caption, live site and README links (new tab), tech list, main text and, when the project has `improvements`, a "What I improved" section with commit links and before/after screenshots. Sets its own page title and description. Unknown slug shows `NotFound`. | `projects`, `ShareButton`, `ExternalLink`, `NotFound`, `buttonFilled`, `buttonOutline`, `sectionTitle` | `App` |
| `ExternalLink` | `src/pages/ProjectPage.jsx` | Link that opens in a new tab with `rel="noopener noreferrer"` and says "(opens in new tab)" to screen readers. | – | `ProjectPage` |
| `ShareButton` | `src/components/ShareButton.jsx` | Share / copy link button with a status message read out by screen readers. | `share` | `ProjectPage` |
| `share` | `src/components/ShareButton.jsx` | Opens the phone's share menu when there is one; otherwise copies the page URL and shows "Link copied", or a hint to copy the address bar if the browser blocks the clipboard. | – | `ShareButton` |
| `NotFound` | `src/pages/NotFound.jsx` | 404 page with its own page title and a button back to the home page. | `buttonOutline` | `App` |
