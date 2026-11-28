# Function references

What every function in the project does and how they relate. Updated with every change.

## How they fit together

```text
main.jsx
└── App            routes
    ├── Home       "/"
    └── NotFound   any unknown URL
```

## Functions

| Function | File | What it does | Uses | Used by |
| --- | --- | --- | --- | --- |
| `App` | `src/App.jsx` | Maps URLs to pages: `/` to `Home`, everything else to `NotFound`. | `Home`, `NotFound` | `main.jsx` |
| `Home` | `src/pages/Home.jsx` | The home page. Placeholder until the teaser cards are built. | – | `App` |
| `NotFound` | `src/pages/NotFound.jsx` | 404 page with its own page title and a link back to the home page. | – | `App` |
