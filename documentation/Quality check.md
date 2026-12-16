# Quality check

Summary of the quality check of Portfolio 2 on the live site, https://stianrostad-portfolio2.netlify.app, measured on 16 December 2026 (issue #9).

| Page | Performance, mobile | Performance, desktop | Accessibility | Best practices | SEO | LCP, mobile | W3C errors | WAVE errors | WAVE contrast errors | WAVE alerts |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [Home](https://stianrostad-portfolio2.netlify.app/) | 100 | 100 | 100 | 100 | 100 | 0.9 s | 0 | 0 | 0 | 5 |
| [Holidaze](https://stianrostad-portfolio2.netlify.app/projects/holidaze) | 96 | 100 | 100 | 100 | 100 | 2.8 s | 0 | 0 | 0 | 0 |
| [Noroff TradeHub](https://stianrostad-portfolio2.netlify.app/projects/noroff-tradehub) | 99 | 100 | 100 | 100 | 100 | 2.1 s | 0 | 0 | 0 | 7 |
| [Beer, Bikes & Boobs](https://stianrostad-portfolio2.netlify.app/projects/beer-bikes-boobs) | 98 | 100 | 100 | 100 | 100 | 2.4 s | 0 | 0 | 0 | 0 |
| [FrontEnd ShitPosting](https://stianrostad-portfolio2.netlify.app/projects/frontend-shitposting) | 98.5 | 100 | 100 | 100 | 100 | 2.3 s | 0 | 0 | 0 | 6 |
| **Average of the five pages** | **98.3** | **100** | **100** | **100** | **100** | **2.1 s** | **0** | **0** | **0** | **3.6** |

## How it was measured

- **Lighthouse** 13.8.0: three runs per page in each of four combinations (light and dark theme, mobile and desktop), 12 runs per page. Each page's number is the median of its runs: six runs for the mobile and desktop performance columns, all 12 for accessibility, best practices and SEO. The last row is the average of the five pages.
- **W3C**: the Nu HTML Checker (the engine behind validator.w3.org/nu) on `index.html` as served, and on each page after React has drawn it, in both themes.
- **WAVE**: the WAVE browser extension, once per page in each combination. WAVE gives the same result every time, and mobile and desktop gave the same numbers, because the HTML is the same at every screen width.

The alerts are not errors: long alternative texts, one "possible heading" and redundant links (two links next to each other to the same address).
