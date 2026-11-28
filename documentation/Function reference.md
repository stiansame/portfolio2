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
        ├── <page>      Home on "/", NotFound on any unknown URL
        │   └── Home
        │       ├── GitHubLink
        │       ├── About
        │       └── ContactForm
        │           ├── invalidFields
        │           ├── handleSubmit ── invalidFields, Netlify Forms
        │           └── clear
        ├── Footer
        └── FloatingLinks
            └── GitHubLink
```

`styles.js` holds the shared classes: `buttonFilled`, `buttonOutline`, `buttonIcon`, `section` and `sectionTitle`.

`src/data/projects.js` holds all project content as one list (`projects`), with no functions. The teaser cards and article pages will read from it. `src/projects.test.js` checks it against the brief's limits, and `ContactForm.test.js` tests `invalidFields`.

## Functions

| Function | File | What it does | Uses | Used by |
| --- | --- | --- | --- | --- |
| `App` | `src/App.jsx` | Maps URLs to pages inside `Layout`: `/` to `Home`, everything else to `NotFound`. | `Layout`, `Home`, `NotFound` | `main.jsx` |
| `Layout` | `src/components/Layout.jsx` | Header, the current page (`<Outlet />`), footer and the floating links. Keeps the footer at the bottom on short pages. | `Header`, `Footer`, `FloatingLinks` | `App` |
| `Header` | `src/components/Header.jsx` | Sticky top bar with the name and theme toggle. On desktop it also holds "projects", "about" and a "get in touch" button. On mobile those links, followed by GitHub, move to a fixed bar at the bottom of the screen. Both menus render from the same `links` list. | `ThemeToggle`, `GitHubLink`, `buttonFilled` | `Layout` |
| `ThemeToggle` | `src/components/ThemeToggle.jsx` | The slider from Portfolio 1: switches between light and dark mode and saves the choice in `localStorage` (`theme`). If storage is blocked, the theme still switches but is not remembered. | – | `Header` |
| `GitHubLink` | `src/components/GitHubLink.jsx` | Link to the GitHub profile (new tab, screen-reader label) with the GitHub mark as an inline SVG. Takes `className`, so each place only sets the styling. | – | `Header`, `Home`, `FloatingLinks` |
| `Footer` | `src/components/Footer.jsx` | Copyright line with the assignment name and code. Extra bottom padding on mobile so the bottom menu does not cover it. | – | `Layout` |
| `FloatingLinks` | `src/components/FloatingLinks.jsx` | GitHub link and back-to-top arrow, fixed in the bottom-right corner on desktop; hidden on mobile. The arrow is a plain `#` link. | `GitHubLink`, `buttonIcon` | `Layout` |
| `Home` | `src/pages/Home.jsx` | The home page: intro with Say hi, See my work and GitHub, then the project section, About me and Contact me. Scrolls to `#projects`, `#about` or `#contact` when arriving from another page. | `About`, `ContactForm`, `GitHubLink`, `buttonFilled`, `buttonOutline`, `buttonIcon`, `section`, `sectionTitle` | `App` |
| `About` | `src/components/About.jsx` | About me text and the list of tools and technologies. | `section`, `sectionTitle` | `Home` |
| `ContactForm` | `src/components/ContactForm.jsx` | Contact section with intro, e-mail link and the form: an error message under each invalid field, a status message under the buttons, honeypot, Send and Clear Form. | `invalidFields`, `handleSubmit`, `clear`, `buttonFilled`, `buttonOutline`, `section`, `sectionTitle` | `Home` |
| `invalidFields` | `src/components/ContactForm.jsx` | Returns the fields that break their rule. With `onlyFilled`, empty fields are skipped, so leaving a field shows only real mistakes. | – | `ContactForm`, `handleSubmit`, `ContactForm.test.js` |
| `handleSubmit` | `src/components/ContactForm.jsx` | Validates all fields, then posts the form to Netlify Forms and shows a success or failure message. | `invalidFields` | `ContactForm` |
| `clear` | `src/components/ContactForm.jsx` | Empties the fields and removes errors and status. | – | `ContactForm` |
| `NotFound` | `src/pages/NotFound.jsx` | 404 page with its own page title and a button back to the home page. | `buttonOutline` | `App` |
