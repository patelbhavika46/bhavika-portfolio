# Bhavika Patel — Freelance Portfolio

> High-converting freelance portfolio built with React + Vite + Tailwind CSS + Framer Motion.
> Live at: **[patelbhavika46.github.io](https://patelbhavika46.github.io)**

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 18 + Vite |
| Styling | Tailwind CSS v3 (dark mode) |
| Animations | Framer Motion |
| Icons | React Icons |
| Type animation | react-type-animation |
| Deployment | GitHub Pages via `gh-pages` |

---

## Project Structure

```
bhavika-portfolio/
├── public/
│   ├── favicon.svg
│   └── resume.pdf          ← place your resume PDF here
│
├── src/
│   ├── components/
│   │   ├── Navbar.jsx       sticky nav with active section highlight
│   │   ├── Hero.jsx         freelance headline, CTA buttons, trust stats
│   │   ├── Services.jsx     4 service cards with pricing & use cases
│   │   ├── WhyChooseMe.jsx  6 trust cards + proof stats
│   │   ├── CaseStudies.jsx  expandable case studies + testimonials
│   │   ├── Skills.jsx       filterable skills grid with progress bars
│   │   ├── About.jsx        bio, avatar, highlights
│   │   ├── Contact.jsx      qualified lead form (service + budget dropdowns)
│   │   └── Footer.jsx       links, availability badge
│   │
│   ├── context/
│   │   └── ThemeContext.jsx  dark / light mode (persisted in localStorage)
│   │
│   ├── data/
│   │   └── portfolio.js     ← EDIT THIS FILE to update all content
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css            Tailwind layers + custom utilities
│
├── index.html               SEO meta tags, Open Graph, Google Fonts
├── vite.config.js
├── tailwind.config.js
└── package.json
```

---

## Updating Content

**All content is managed in a single file: `src/data/portfolio.js`**

You never need to touch any component file to update text, skills, projects, or services.

### Personal info & hero config

```js
// src/data/portfolio.js

export const personalInfo = {
  name: "Bhavika Patel",
  email: "bhavika.patel3005@gmail.com",
  location: "Canada (Remote-friendly)",
  github: "https://github.com/patelbhavika46",
  linkedin: "https://www.linkedin.com/in/bhavika30/",
  whatsapp: "",       // "https://wa.me/1xxxxxxxxxx" or leave blank to hide
  resumeUrl: "/resume.pdf",
  bio: `...`,
};

export const freelanceInfo = {
  available: true,                        // controls the green "Open for Freelance" badge
  availabilityText: "Open for Freelance",
  responseTime: "< 24h response",
  pricingHint: "Starting at $40/hr",     // set to "" to hide pricing
  headline: [                             // cycles in the hero type animation
    "I Build Scalable APIs",
    "I Fix Critical Backend Issues",
    ...
  ],
  trustStats: [                           // 4 stats shown below the CTA buttons
    { value: "10+", label: "Years Experience" },
    ...
  ],
};
```

### Services

```js
export const services = [
  {
    id: 1,
    icon: "api",                // "api" | "bug" | "database" | "dashboard"
    title: "API Development",
    tagline: "...",
    description: "...",
    tech: ["PHP", "Laravel", ...],
    useCases: ["...", "..."],
    startingPrice: "$500",      // set to "" to hide
    deliveryTime: "3–7 days",
  },
  // add more services here
];
```

### Case Studies

```js
export const caseStudies = [
  {
    id: 1,
    tag: "Database Optimisation",
    tagColor: "orange",          // "orange" | "green" | "red" | "blue"
    title: "80% Faster Queries for a Fintech SaaS",
    client: "Fintech SaaS (India)",
    industry: "Financial Services",
    duration: "5 days",
    problem: "...",
    solution: "...",
    results: [
      { metric: "80%",    label: "Reduction in query time" },
      { metric: "12s→2s", label: "Page load time" },
      // up to 4 metrics displayed as cards
    ],
    tech: ["PostgreSQL", "Redis", "PHP"],
  },
];
```

### Testimonials

```js
export const testimonials = [
  {
    id: 1,
    name: "James R.",
    role: "CTO",
    company: "FinPay Solutions",
    avatar: "",      // leave blank for initials fallback, or "/avatars/james.jpg"
    text: "...",
    rating: 5,
  },
];
// set to [] to hide the testimonials section entirely
```

### Skills

```js
export const skills = [
  { name: "PHP",    category: "Backend",        level: 92 },
  { name: "AWS",    category: "Cloud & DevOps", level: 80 },
  { name: "MySQL",  category: "Database",       level: 90 },
  { name: "Kafka",  category: "Messaging",      level: 78 },
  { name: "React",  category: "Frontend",       level: 78 },
  // categories are auto-derived — adding a new category auto-adds a filter button
];
```

---

## Getting Started

```bash
# Install dependencies
npm install

# Start dev server (http://localhost:5173)
npm run dev

# Production build
npm run build

# Preview production build locally
npm run preview
```

---

## Adding Your Resume

Drop your PDF into the `public/` folder:

```
public/resume.pdf
```

The "Download CV" link in the Hero section points to `/resume.pdf` automatically.

---

## Deploying to GitHub Pages

### One-time setup

1. Create a repository named **`patelbhavika46.github.io`** on GitHub (must match your username exactly).

2. Initialise git and push:

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/patelbhavika46/patelbhavika46.github.io.git
git push -u origin main
```

3. Deploy:

```bash
npm run deploy
```

This runs `vite build` then pushes the `dist/` folder to the `gh-pages` branch.

4. In your GitHub repo, go to **Settings → Pages** and set the source to the `gh-pages` branch.

Your site will be live at `https://patelbhavika46.github.io` within a few minutes.

### Updating the live site

Any time you make changes:

```bash
npm run deploy
```

That's it — no CI setup needed.

---

## Dark / Light Mode

The theme is toggled via the sun/moon icon in the navbar. The preference is stored in `localStorage` and respects the OS preference on first visit.

Tailwind's `darkMode: 'class'` strategy is used — a `dark` class is added/removed on `<html>`.

---

## Customising the Colour Palette

Edit `tailwind.config.js`:

```js
theme: {
  extend: {
    colors: {
      primary: {          // indigo/violet — used for buttons, accents, progress bars
        500: '#6366f1',
        600: '#4f46e5',
        ...
      },
      accent: {           // green — used for the "Hire Me" CTA and availability badge
        400: '#34d399',
        500: '#10b981',
        600: '#059669',
      },
      dark: {             // background shades for dark mode
        900: '#0a0a0f',
        800: '#0f0f1a',
        ...
      }
    }
  }
}
```

---

## Contact Form

The form currently opens the user's default mail client with a pre-filled email. To use a real form backend instead, replace the `handleSubmit` function in `src/components/Contact.jsx` with a `fetch()` call to:

- **[Formspree](https://formspree.io)** — free tier available, no backend needed
- **[EmailJS](https://emailjs.com)** — sends directly from the browser
- Your own API endpoint

Example with Formspree:

```js
const handleSubmit = async (e) => {
  e.preventDefault();
  setStatus('sending');
  await fetch('https://formspree.io/f/YOUR_FORM_ID', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(form),
  });
  setStatus('sent');
};
```

---

## License

Personal portfolio — all rights reserved. Feel free to use the structure as inspiration but please don't republish as your own template.
