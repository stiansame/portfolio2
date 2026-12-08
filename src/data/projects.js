// All project content. Teaser cards and article pages both read from here; src/projects.test.js checks the limits.
// Optional per project:
// - versions: { repo, originalUrl, improvedUrl }. The graded code is the tag `innlevert`; the article page builds the GitHub links from repo.
// - beforeAfter: { before, after, alt, caption }: two screenshot paths shown in a slider in place of the main image.
// - improvements: [{ title, problem, solution, commitUrl, icon, source, metric }], shown in the "What I improved" tab.
//   problem is the feedback (or finding), solution what I did. icon is a key in components/Improvements.jsx,
//   source is "feedback" or "own", and the optional metric is a measured before → after shown as a chip.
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
    beforeAfter: {
      before: "/images/improvements/beer-bikes-boobs/before-post.jpg",
      after: "/images/improvements/beer-bikes-boobs/after-post.jpg",
      alt: "the post page of the blog",
      caption: "The post page before and after the visual upgrade. Drag the slider to compare.",
    },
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
    improvements: [
      {
        title: "Contact form: show every error, in red, and confirm the send",
        problem: "Submitting an invalid form showed only the browser's pop-up for the e-mail field. The other rules only appeared after fixing that one, the warnings were not red, and after a valid send the fields just cleared with no message.",
        solution: "The form has novalidate, so the JavaScript checks all four fields on submit and shows every error at once, under its field. Errors are a contrast-checked red (#b00020) and linked to the field with aria-invalid and aria-describedby. A valid send shows a success message with role=\"status\". I also fixed a bug where the success message was removed right after it appeared.",
        commitUrl: "https://github.com/stiansame/project-exam-1-stiansame/commit/68647a8",
        icon: "form",
        source: "feedback",
      },
      {
        title: "Missing form labels and other WAVE errors",
        problem: "The contact page had form fields without labels.",
        solution: "The contact form got visible labels, and the comment and reply forms got screen reader labels. WAVE also found icon links, the \"back to top\" link and the menu toggle without text, so they got an aria-label or hidden text. WAVE errors went from 7 to 0 on the home page, 11 to 0 on a post and 13 to 0 on contact.",
        commitUrl: "https://github.com/stiansame/project-exam-1-stiansame/commit/e1934d0",
        icon: "accessibility",
        source: "feedback",
        metric: "WAVE errors 13 → 0 on contact",
      },
      {
        title: "Semantic HTML inside <main>",
        problem: "Use <section>, <article> and <aside> inside <main> for better semantics.",
        solution: "Five pages now use <section> for page parts, <article> for each post and comment and <aside> for the sidebar. The JavaScript that builds posts also creates <article> elements.",
        commitUrl: "https://github.com/stiansame/project-exam-1-stiansame/commit/8c6c8a8",
        icon: "code",
        source: "feedback",
      },
      {
        title: "Load fonts from CSS, not from links in <head>",
        problem: "Import the font family through CSS for fewer links in <head>.",
        solution: "I went one step further and self-host the fonts. The 8 woff2 files are in /fonts and loaded with @font-face in css/fonts.css, so there are no Google Fonts links and no requests to a third party. The licences are in fonts/LICENSES.txt.",
        commitUrl: "https://github.com/stiansame/project-exam-1-stiansame/commit/eb4a6dc",
        icon: "type",
        source: "feedback",
      },
      {
        title: "CSS variables in their own file",
        problem: "Move the CSS variables into their own variables.css.",
        solution: "All shared colours and sizes are in css/variables.css, loaded with its own link tag before the other stylesheets on every page. The accent colour and the new error and success colours use the variables.",
        commitUrl: "https://github.com/stiansame/project-exam-1-stiansame/commit/c8b9529",
        icon: "palette",
        source: "feedback",
      },
      {
        title: "One utility for API errors",
        problem: "Show errors for fetchSingle.js too, and make a utility that takes error.message and builds the HTML.",
        solution: "renderError(container, error, intro) in js/ui/message.js shows a friendly first line plus the error message. It is built with DOM methods, so the message is shown as text and never parsed as HTML. It is used at all 7 places where an API call can fail, including fetchSingle.js. Every fetch now also checks response.ok, and two bugs found on the way were fixed.",
        commitUrl: "https://github.com/stiansame/project-exam-1-stiansame/commit/feedc68",
        icon: "alert",
        source: "feedback",
      },
      {
        title: "Visual upgrade: notebook pages and polaroids",
        problem: "Not from the feedback. The post text was small and did not sit on the ruled lines, so the notebook effect was lost.",
        solution: "One line unit drives the line height, the ruled lines and all vertical spacing, so the 14 px text sits on the lines on every screen size. Titles are handwritten (Just Another Hand), the category is a strip of pink washi tape, and the meta line (author, date and reading time) sits under the title. Post images and list images are polaroids with a white frame, a slight tilt and tape. The blog list and the post page share the look in css/notebook.css.",
        commitUrl: "https://github.com/stiansame/project-exam-1-stiansame/commit/4d5df84",
        icon: "sparkles",
        source: "own",
      },
      {
        title: "Step between images in the modal",
        problem: "Not from the feedback. To see the next image, the reader had to close the modal and click a new one.",
        solution: "The modal has previous and next buttons, arrow key support, swipe on touch screens and a counter such as \"3 / 6\". They are only shown when the post has more than one image. The modal shows the full-size file and has dialog semantics.",
        commitUrl: "https://github.com/stiansame/project-exam-1-stiansame/commit/c5b16f0",
        icon: "images",
        source: "own",
      },
      {
        title: "Faster pages: no render-blocking icons, imports or layout shift",
        problem: "Not from the feedback. After the other improvements, Lighthouse still gave the home page only 67 for performance. The Font Awesome kit blocked rendering, the stylesheets loaded each other through a chain of @import, the post page jumped when the post loaded, and the images were larger than they are shown.",
        solution: "The icons are one SVG sprite used with <use> instead of the Font Awesome kit. Every stylesheet has its own link tag, Hotjar loads after the page, the images are WebP with sizes and lazy loading, and _headers lets the browser cache fonts, icons and images. The header logo and the post keep their space while they load, so nothing shifts. Compared with the graded site, performance went from 68 to 94 on the home page, 70 to 93 on a post and 76 to 97 on contact.",
        commitUrl: "https://github.com/stiansame/project-exam-1-stiansame/commit/6de5e00",
        icon: "gauge",
        source: "own",
        metric: "Performance 68 → 94 on home",
      },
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
