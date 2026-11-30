# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Hiring teams evaluating Aries Razak (Muhammad Aries Irhan bin Abd Razak) for application support, business systems, SaaS support, integration support and IT operations roles. Two audiences carry equal weight:

- Recruiters and IT managers at Malaysian companies, including retail, F&B and multi-site businesses like Aries's current and past employers.
- Employers across Southeast Asia and remote-first companies.

They arrive from a shared link (CV, LinkedIn, application), usually short on time, and need to judge quickly whether Aries can handle real application incidents, integrations and multi-site IT work, then decide whether to reach out.

## Product Purpose

A personal portfolio and interactive résumé that shows real support work instead of listing tools. Success is a hiring manager understanding what Aries has actually done and getting in touch (email or LinkedIn) or opening the résumé.

## Positioning

Hands-on, honestly labelled evidence from real multi-site retail and F&B operations: Xilnex POS troubleshooting and vendor escalation, delivery-platform configuration (GrabFood, foodpanda, ShopeeFood), new-outlet IT setup, and leading the internal Google Workspace to Lark migration at HWC Coffee Malaysia. Every case states what kind of evidence it is (resolved and retested, vendor recovery verified, investigation, assessment), which a candidate padding a résumé cannot copy.

## Operating Context

- Current role: System Application Specialist, emart24 Malaysia (September 2025 to present). Past: IT Support at HWC Coffee Malaysia (Palaterium Sdn Bhd), March 2024 to September 2025; IT Technician, managed print services; IT Intern (Application Development), Attorney General's Chambers of Malaysia.
- Based in Selangor / Kuala Lumpur, Malaysia.
- Visitors usually come from a link in an application, CV or LinkedIn, on desktop or phone, and may print or save the résumé as PDF.

## Capabilities and Constraints

- Single-page React 19 + Vite + Tailwind site on Vercel, with a small `/api/visitors` serverless function. Routes are `/` with `?lang=`, `?view=` and `#case-…`; unknown paths return a real 404.
- 13 case studies (4 featured on the homepage, the rest in a searchable, filterable explorer) with deep links; experience timeline; skills grouped into 4 areas linked to the cases that prove them; education and credentials; a clearly separated "currently learning" entry (UiPath / RPA).
- Printable résumé modal (Print / Save PDF) and a plain-text summary view.
- Interactive Lab (Portfolio Shell, Skill Atlas, Computing Lab, Beep to Receipt). These use generic illustrative examples and must stay labelled as illustrative, separate from employer systems.
- Build also generates static, crawlable case pages under `/cases/`, a no-script homepage fallback, a sitemap and a 404 page from the same content data.
- Four locales must keep working for every change: English (`en-MY`), Bahasa Melayu (`ms-MY`), Simplified Chinese (`zh-Hans-MY`) and Tamil (`ta-MY`). `npm run validate:i18n` checks key parity.
- Content model lives in `src/data/universeContent.ts`; `npm run validate:content` enforces it.

## Brand Commitments

- Name: "Aries Razak" for display; full legal name on the résumé.
- Profile descriptor: "Application Support & Business Systems"; homepage positioning "IT Operations & Application Support".
- Voice: first person, plain and factual, describing what was investigated, coordinated and verified. No em dashes in content (enforced).

## Evidence on Hand

- 13 written case studies in `src/data/universeContent.ts`, each with an evidence label.
- Employment history, UiTM Diploma in Computer Science and Mathematics (2019 to 2022), AWS Certified Cloud Practitioner, AI Teach Malaysia Generative AI Copilot programme.
- Contact: email and LinkedIn profile. Link-preview image at `public/og-image.png`.
- Absent, and not to be fabricated: quantified outcomes (outlet counts, user counts, ticket volumes, resolution times), testimonials or references, employer logos, a standalone PDF résumé file.

## Product Principles

1. **Evidence over adjectives.** Show what was done and how it was verified; never add metrics, titles or results that Aries has not confirmed. Keep evidence labels honest (resolved vs investigation vs vendor-led).
2. **Respect a busy reviewer.** The core story (role, focus, best cases, contact) must be clear within the first screen and reachable in a few clicks on any device.
3. **Illustrations stay illustrative.** Teaching tools and diagrams are clearly marked as generic examples, never presented as employer systems.
4. **Every language is first-class.** A change is not done until it works in all four locales.

## Accessibility & Inclusion

WCAG 2.2 AA is required. The CI axe scan (`npm run test:e2e`) checks the homepage, an expanded case and the résumé on desktop and mobile; keep it passing. Respect reduced-motion preferences for all animation.
