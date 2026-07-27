# Ghulam Mustafa — Portfolio (React + Vite)

A full, multi-page developer portfolio built with React, Vite and React Router, styled in the
dark "iOS 26" volumetric-glass direction: pill-shaped glass CTA buttons with pointer-tracked
internal light, buttonless glow nav links, and glass-panel cards throughout.

## Pages
- `/` — Home (hero, intro, skills highlight, experience highlights, featured projects, why hire me, CTA)
- `/about` — About (summary, education timeline, technical journey, core values, technologies)
- `/experience` — Experience (detailed responsibilities & learning outcomes per role)
- `/projects` — Projects (all 3 projects with features & tech stack)
- `/skills` — Skills (full categorized skill grid)
- `/contact` — Contact (info card + contact form)
- `/resume` — Resume (download / view page)

## Getting started

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (usually `http://localhost:5173`).

To build for production:

```bash
npm run build
npm run preview
```

## Things to personalize before publishing
- Replace the portrait placeholder in `src/pages/Home.jsx` with a real photo.
- Add your resume file at `public/resume.pdf` (the Resume page and header "Resume" button link to it).
- Update the email, phone, LinkedIn and GitHub links in `src/components/Footer.jsx` and `src/pages/Contact.jsx`.
- Wire the contact form in `src/pages/Contact.jsx` up to a real submission handler (e.g. Formspree, EmailJS, or your own API route) — it currently just confirms the message is ready to send.
- Swap the `View Project` / `GitHub` link placeholders (`#`) in `src/pages/Home.jsx` and `src/pages/Projects.jsx` for your real project and repo URLs.

## Stack
- React 18
- Vite 5
- React Router 6
- Plain CSS with design tokens (no framework) — all styling lives in `src/index.css`
