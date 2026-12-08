// All project content. Teaser cards and article pages both read from here; src/projects.test.js checks the limits.
// Optional per project:
// - versions: { repo, originalUrl, improvedUrl }. The graded code is the tag `innlevert`; the article page builds the GitHub links from repo.
// - improvements: [{ title, problem, solution, commitUrl, before, after }], shown as "What I improved".
//   problem is the feedback (or finding), solution what I did. before/after are screenshot paths (both or neither), shown in a slider.
// Measurements come from documentation/measurements/ through src/data/measurements.js.
// src/projects.test.js checks links and image sizes.
// Images: 16:9 screenshots (top of the page), JPEG under 200 KB. Beer, Bikes & Boobs still uses the old screenshot from Portfolio 1.
/** Two-digit project number for list position i: 0 → "01". Used by the carousel and the 404 page. */
export const projectNumber = (i) => String(i + 1).padStart(2, "0");

export const projects = [
  {
    slug: "frontend-shitposting",
    title: "FrontEnd ShitPosting",
    course: "JavaScript 2",
    teaser: "A social media front end where users register, post, comment, react and follow each other, built on the Noroff API.",
    summary: "A JavaScript front end for an existing social media platform, with full create, read, update and delete for posts.",
    image: "/images/frontend-shitposting.jpg",
    imageAlt: "The FrontEnd ShitPosting feed: a list of posts with images, tags, likes and comments, and search and filter on the left",
    imageCaption: "The post feed, with search, a filter and a button for new posts.",
    liveUrl: "https://noroffsocialfrontendshitposting.netlify.app/feed/",
    readmeUrl: "https://github.com/stiansame/fed2_ca2#readme",
    versions: {
      repo: "fed2_ca2",
      originalUrl: "https://noroffsocialfrontendshitposting.netlify.app/",
      improvedUrl: "https://fed2-ca2-frontend-shitposting-v2.netlify.app/",
    },
    tech: ["JavaScript", "Tailwind CSS", "Noroff Social API"],
    body: [
      "The brief was to build a new front end for an existing social media platform, using only the provided API. Users with a Noroff e-mail can register, log in and view a feed they can search and filter.",
      "Logged-in users can create, edit and delete their own posts. I also built the optional features: comments, reactions, following other profiles and changing profile media. Authentication uses a JWT token kept in localStorage.",
    ],
  },
  {
    slug: "noroff-tradehub",
    title: "Noroff TradeHub",
    course: "Semester Project 2",
    teaser: "An auction site where users list items for sale and bid on items from others, with a clean and easy-to-use interface.",
    summary: "An auction site for the Noroff community: list items, place bids and follow your own listings and wins.",
    image: "/images/noroff-tradehub.jpg",
    imageAlt: "Noroff TradeHub live listings: auction cards with item photos, highest bid and time left",
    imageCaption: "Live listings with search, sorting, highest bid and time left.",
    liveUrl: "https://fed2-sp2-auctionsite.netlify.app/",
    readmeUrl: "https://github.com/stiansame/fed2_SP2_auctionsite#readme",
    versions: {
      repo: "fed2_SP2_auctionsite",
      originalUrl: "https://fed2-sp2-auctionsite.netlify.app/",
      improvedUrl: "https://sp2-noroff-tradehub-v2.netlify.app/",
    },
    tech: ["JavaScript", "Vite", "Tailwind CSS", "Vitest", "Playwright"],
    body: [
      "Semester Project 2 was an auction website where users can add items to be bid on, and bid on items other users have put up for auction. Registered users get credits to bid with.",
      "The project is built with Vite and Tailwind CSS, and quality is kept up with ESLint, Prettier and Husky. Unit tests run with Vitest and end-to-end tests with Playwright.",
    ],
  },
  {
    slug: "beer-bikes-boobs",
    title: "Beer, Bikes & Boobs",
    course: "Project Exam 1",
    teaser: "A blog that fetches its posts from a headless WordPress REST API, with a home page, post list, post pages and contact.",
    summary: "A blog site with posts from a headless WordPress, designed and built from scratch in HTML, CSS and JavaScript.",
    image: "/images/beer-bikes-boobs.jpg",
    imageAlt: "The Beer, Bikes & Boobs blog home page with the latest posts",
    imageCaption: "The home page, with the latest posts from WordPress.",
    liveUrl: "https://beerbikesnboobs.netlify.app/",
    readmeUrl: "https://github.com/stiansame/project-exam-1-stiansame#readme",
    versions: {
      repo: "project-exam-1-stiansame",
      originalUrl: "https://beerbikesnboobs.netlify.app/",
      improvedUrl: "https://pe1-stianrostad-beer-bikes-boobs-v2.netlify.app/",
    },
    tech: ["HTML", "CSS", "JavaScript", "WordPress REST API"],
    body: [
      "Project Exam 1 was to create a blog with at least a home page, an about page, a list of posts, a page for each post and a contact page. I chose the topics and the design myself.",
      "WordPress is used as a headless CMS: the posts are written in WordPress and fetched with its REST API, while the site itself is plain HTML, CSS and JavaScript.",
    ],
  },
  {
    slug: "holidaze",
    title: "Holidaze",
    course: "Project Exam 2",
    teaser: "An accommodation booking site: search venues, check availability and book, while hosts manage their own listings.",
    summary: "An accommodation booking front end for the Noroff Holidaze API, for both guests and venue managers.",
    image: "/images/holidaze.jpg",
    imageAlt: "The Holidaze account dashboard for a venue manager: profile, booking statistics, own venues and upcoming stays",
    imageCaption: "The account dashboard for a signed-in venue manager.",
    liveUrl: "https://holidaze-fed2-pe2-stiansame.netlify.app/",
    readmeUrl: "https://github.com/stiansame/fed2_pe2_holidaze#readme",
    tech: ["React", "React Router", "TanStack Query", "Tailwind CSS", "Leaflet"],
    body: [
      "Holidaze is the front end for an accommodation booking site, built on the existing Noroff Holidaze API. Guests can browse and search venues, check availability and manage their bookings.",
      "Venue managers can create, edit and delete their own venues and see the bookings for them. The site is built with React, React Router, TanStack Query and Tailwind CSS, with Leaflet maps.",
    ],
  },
];
