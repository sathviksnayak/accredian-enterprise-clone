# Accredian Enterprise — Partial Clone

A partial clone of the [Accredian Enterprise](https://enterprise.accredian.com/) landing page, built with Next.js (App Router) and Tailwind CSS, as part of an assignment.




## Tech Stack
- **Next.js 16** (App Router, functional components + hooks)
- **React 19**
- **Tailwind CSS v4**
- Plain JavaScript (no TypeScript)
- Next.js API Routes for the lead capture form (bonus feature)

## Setup Instructions
```bash
# Install dependencies
npm install

# Run the dev server
npm run dev
# App runs at http://localhost:3000

# Production build
npm run build
npm run start
```

## Project Structure
```
app/
  layout.jsx          # Root layout, global metadata
  page.jsx            # Assembles all landing page sections
  globals.css         # Tailwind import + custom brand theme tokens
  api/lead/route.js   # POST endpoint for lead capture form (mock persistence)
components/
  Navbar.jsx          # Sticky nav with mobile hamburger menu
  Hero.jsx            # Hero section with CTA buttons
  TrustedBy.jsx        # Logo strip
  Programs.jsx        # Program cards (reusable ProgramCard)
  WhyUs.jsx           # Stats + reasons grid
  Testimonials.jsx    # Testimonial cards
  CTASection.jsx       # Wraps the lead form with supporting copy
  LeadForm.jsx         # Client component, form state + fetch to /api/lead
  Footer.jsx           # Footer with link columns
```

## Approach
1. **Scoped the sections** the reference site has (hero, trusted-by strip, programs, why-us/stats, testimonials, CTA/lead form, footer) since the enterprise-training landing page pattern is fairly standard across this category of B2B sites.
2. **Started from `create-next-app`** with the App Router and Tailwind, then stripped TypeScript in favor of plain JS/JSX to match my primary stack.
3. **Built section-by-section as isolated components** in `/components`, each self-contained with its own data array at the top (e.g. `PROGRAMS`, `TESTIMONIALS`) so content can be edited without touching layout/markup.
4. **Extracted reusable sub-components** where a section repeats a shape — e.g. `ProgramCard` inside `Programs.jsx`, `Field` inside `LeadForm.jsx` — instead of duplicating JSX per item.
5. **Kept interactivity minimal but real**: the mobile nav toggle and the lead form are the only `"use client"` components; everything else stays a server component by default.
6. **Added the bonus lead capture form** wired to a real Next.js API route (`app/api/lead/route.js`) with basic validation (required fields, email format) and an in-memory mock store, clearly commented as swappable for a real database.
7. **Responsive design**: mobile-first with Tailwind's `sm:`/`md:` breakpoints; verified at mobile and desktop widths.

## AI Usage
I used Claude during development for:
- **Scaffolding the initial file/folder structure** and generating the boilerplate for each section component.
- **Drafting placeholder copy** (program descriptions, testimonials, stat labels) that fits an enterprise upskilling brand, since I didn't want to lift real copy from the live site.
- **Debugging the build** — a `next/font` Google Fonts fetch failure in a network-restricted environment, resolved by switching to a system font stack.

What I modified/reviewed manually:
- Verified the component structure matches how I'd normally organize a React project (data arrays separated from markup, one section per file).
- Reviewed and adjusted the Tailwind color tokens and spacing to get the visual rhythm I wanted, rather than accepting the first pass.
- Tested the lead form end-to-end (client validation, API response states: idle/loading/success/error) before treating it as done.
- Cleaned up unused starter assets (default Next.js SVGs, TypeScript config) left over from `create-next-app`.

## Improvements With More Time
- Replace the in-memory lead store with a real database (MongoDB/Postgres) and add an admin view to see submitted leads.
- Add scroll-triggered entrance animations (e.g. with Framer Motion) for section reveals.
- Pull real logos/testimonials with proper attribution instead of placeholder text, if given content to use.
- Add a dedicated program detail page (dynamic route) instead of anchor-linking each card back to the contact form.
- Write basic component tests (React Testing Library) for the lead form's validation logic.
- Add an `og:image` and proper SEO metadata per section for social sharing.
