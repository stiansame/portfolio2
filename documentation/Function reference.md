# Function reference

What every function in the project does and how they relate. Updated with every change.

## How they fit together

```text
main.jsx            sets light/dark theme before the first render
└── App             routes
    └── Layout      shared frame for every page
        ├── Header
        │   └── ThemeToggle
        ├── <page>  Home on "/", NotFound on any unknown URL
        └── Footer
```

`styles.js` holds the shared button classes (`buttonFilled`, `buttonOutline`), used by `Home` and `NotFound`.

## Functions

| Function | File | What it does | Uses | Used by |
| --- | --- | --- | --- | --- |
| `App` | `src/App.jsx` | Maps URLs to pages inside `Layout`: `/` to `Home`, everything else to `NotFound`. | `Layout`, `Home`, `NotFound` | `main.jsx` |
| `Layout` | `src/components/Layout.jsx` | Header, the current page (`<Outlet />`) and footer. Keeps the footer at the bottom on short pages. | `Header`, `Footer` | `App` |
| `Header` | `src/components/Header.jsx` | Name as a link to the home page, and the theme toggle. | `ThemeToggle` | `Layout` |
| `ThemeToggle` | `src/components/ThemeToggle.jsx` | The slider from Portfolio 1: switches between light and dark mode and saves the choice in `localStorage` (`theme`). | – | `Header` |
| `Footer` | `src/components/Footer.jsx` | Copyright line and links to GitHub, LinkedIn and e-mail, rendered from one list. | – | `Layout` |
| `Home` | `src/pages/Home.jsx` | The home page: intro and two buttons. Teaser cards come next. | `buttonFilled`, `buttonOutline` | `App` |
| `NotFound` | `src/pages/NotFound.jsx` | 404 page with its own page title and a button back to the home page. | `buttonOutline` | `App` |
