# GlobiSync — PRD

## Problem Statement
Premium, modern, corporate website for GlobiSync — a UK-based international commerce and market expansion consultancy. Look & feel: McKinsey / Deloitte / Kearney style boutique international trade firm. NOT a digital marketing or e-commerce agency aesthetic.

## Architecture
- Frontend only (React + React Router + Tailwind + lucide-react)
- Multi-page app with shared Header / Footer
- Routes: /, /about, /services, /fulfillment, /industries, /contact
- Fonts: Playfair Display (headings) + Manrope (body) via Google Fonts
- Color tokens: Deep Navy #0A192F, White, Charcoal #333, Gold #D4AF37
- Frontend-only contact form: validation + success state + Calendly/Email CTAs

## User Personas
1. Brand founders / SME owners considering UK or Asia expansion
2. Asian manufacturers seeking UK market entry
3. UK consumer brands expanding into India / Asia
4. Marketplace sellers needing operational + fulfillment partner

## What's been implemented (Dec 2025)
- Premium hero with London architecture background + dual CTA
- Hero overlay corridor list (UK / India / Pakistan / Bangladesh / Vietnam / Thailand / Africa)
- Marketplace marquee strip
- Stats with grid-borders micro-theme (20+ markets, 50+ brands, 2 hubs, 8+ yrs)
- Who We Are 4-up block
- Trade corridors section (world map background)
- Services preview tetris grid (6 services)
- Founder section with Sunny Chauhan photo + quote + MBA badge
- Industries strip
- CTA strip with logistics image
- About page: mission, founder deep dive, principles, CTA
- Services page: 7 services with bullet points + engagement model + CTA
- Fulfillment page: UK + India capabilities + How it works + CTA
- Industries page: 7 industries with imagery + Why GlobiSync + CTA
- Contact page: validated form (name, email, company, country, goals, method) → success state with Calendly + mailto CTAs

## Backlog (P1/P2)
- P1: Wire contact form to a real backend (FastAPI + MongoDB) and email notifications (Resend/SendGrid)
- P1: Real Calendly link & founder photograph swap
- P2: Case studies / client logos / testimonials section
- P2: Blog / insights section for SEO authority
- P2: Localised landing pages (UK→India, India→UK)
