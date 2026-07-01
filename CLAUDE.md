# Ben Sherwood — Personal Portfolio

## Purpose

Single-page portfolio site for Ben Sherwood at **bensherwood.dev**. Target audience: NZ IT hiring managers. Goal: showcase understanding of AI agents and AI development through project demos. Personal details (resume, work history) are intentionally excluded — visitors are directed to a CV/cover letter for those.

## Stack

- **Frontend:** Vite + React
- **Styling:** Tailwind CSS with dark/light mode toggle
- **Hosting:** Vercel, custom domain `bensherwood.dev`
- **Backend:** Not yet implemented. FastAPI on Render is the planned path for future interactive demos.

## Page Structure

Single scrollable page with four sections. No routing library needed.

```
Hero → Skills → Projects → Contact
```

- **Hero** — Name, tagline, brief positioning statement about AI development
- **Skills** — Simple visual list/grid (no progress bars or gimmicks)
- **Projects** — Card grid; each card opens a modal with full project detail
- **Contact** — Form (name, email, message). No navbar link needed if it sits at the bottom.

A sticky navbar at the top handles smooth-scroll navigation and the dark/light toggle.

## File Structure

```
src/
  components/
    Navbar.jsx          # sticky nav + theme toggle
    Hero.jsx
    Skills.jsx
    Projects.jsx        # renders ProjectCard grid
    ProjectCard.jsx     # card with "View" button
    ProjectModal.jsx    # modal overlay for project detail
    Contact.jsx         # contact form
    Footer.jsx          # minimal footer
  data/
    projects.js         # array of project objects — add new projects here
    skills.js           # array of skill strings or objects
  hooks/
    useTheme.js         # dark/light toggle, persists to localStorage
  App.jsx
  main.jsx
  index.css             # Tailwind directives + CSS custom properties
```

## Adding a New Project

Add an object to `src/data/projects.js`. All fields are optional except `id`, `title`, and `description`.

```js
{
  id: 'unique-slug',
  title: 'Project Name',
  description: 'One-line summary shown on the card.',
  detail: 'Longer markdown-friendly text shown in the modal.',
  tags: ['AI Agents', 'Python', 'FastAPI'],
  repoUrl: 'https://github.com/...',
  liveUrl: '',          // leave empty to hide button
  image: '/images/project-name.png',  // optional
}
```

## Theming

Dark/light mode uses Tailwind's `dark:` variant (class strategy). The `<html>` element gets `class="dark"` or has it removed. The chosen theme is stored in `localStorage` under the key `theme`.

Design direction: minimalist and stylish. Avoid gradients, heavy shadows, or decorative clutter. Typography and whitespace do the work.

## Contact Form

**Current state:** The recipient email (`ben.sherwood0@gmail.com`) is hardcoded as a placeholder. The form UI exists but actual email sending is **not wired up**.

**Before go-live:** Replace with Formspree or EmailJS so the address is never exposed in the client bundle. Formspree is the simpler option — create a free form endpoint, swap the `action` URL, done. No backend required.

Do not add backend infrastructure just to handle the contact form.

## Hosting & Deployment

- Vercel free tier, connected to GitHub repo, auto-deploys on push to `main`
- Custom domain: `bensherwood.dev` (DNS configured in Vercel dashboard)
- No environment variables needed until the contact form is wired to a real service

## Conventions

- Components are function components with named exports
- No default exports
- Props typed with JSDoc `@param` comments if non-obvious (no TypeScript for now)
- Tailwind classes only — no inline styles, no CSS modules alongside Tailwind
- Mobile-first responsive design (`sm:`, `md:` breakpoints)
- Accessibility: semantic HTML, `aria-label` on icon-only buttons, focus-visible ring on interactive elements

## Out of Scope (for now)

- Blog
- Resume download
- Work history / timeline
- Interactive AI demos (backend not scaffolded)
- Authentication
