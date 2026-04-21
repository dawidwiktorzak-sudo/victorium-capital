# Victorium Capital Investment Operating System — Arvion Visual Language

**Category**: Financial Dashboard / Portfolio Management | **Theme**: Dark (Arvion) | **Aesthetic**: Ultra-luxury institutional investment platform with glassmorphism, bold typography, and precision gold accents

## Tone & Differentiation

Arvion Construction visual language applied to institutional capital management. Ultra-dark (#0a0a0a base, #111111 zones, #141414 elevated), exact gold #C4A84A accents (never neon), bold 0.1em uppercase letter-spacing headers, frosted glassmorphism cards, precision data hierarchy. Investment operating system for serious capital allocation. Trust-first, zero decoration, maximum institutional credibility.

## Color Palette

| Semantic | OKLCH | Hex | Purpose |
| --- | --- | --- | --- |
| Background (page base) | 0.065 0.002 60 | #0a0a0a | Ultra-dark foundation |
| Card/Surface (zones) | 0.12 0.002 60 | #111111 | Elevated content |
| Popover (areas) | 0.135 0.002 60 | #141414 | Most elevated |
| Primary (gold) | 0.675 0.115 62 | #C4A84A | CTAs, highlights, active states |
| Accent (gold) | 0.675 0.115 62 | #C4A84A | Active nav, returns, equity |
| Foreground (text) | 0.94 0 0 | #f0f0f0 | Primary text |
| Muted (secondary) | 0.18 0.002 60 | #1a1a1a | Inactive text, borders |
| Sidebar (deepest) | 0.075 0.002 60 | #0F0E0C | Navigation background |
| Destructive | 0.58 0.22 22 | #d32f2f | Negative returns, alerts |
| Success | 0.62 0.18 145 | #4caf50 | Positive returns, distributions |

## Typography

| Layer | Font | Role | Properties |
| --- | --- | --- | --- |
| Display | General Sans | Headers, labels, UI titles | 700–900 weight, 0.1em tracking |
| Body | Lora | Body copy, descriptions, tables | 400–600 weight, serif |
| Mono | JetBrains Mono | Numbers, KPIs, yields, IRR, transaction IDs | 600 weight, tabular-nums |

## Structural Zones & Features

| Zone | Treatment | Details |
| --- | --- | --- |
| Sidebar | #0F0E0C bg, 3px gold left bar active | Nav: Dashboard, Portfolio, Assets, Projects, Investors, Distributions, Documents, Analytics, Settings |
| Header | #111111 bg, 1px border-b, gold rule | Logo, user profile, currency/language toggles |
| KPI Strip | 0.12 0.002 60 bg, glass-card, gold border | 48–64px mono value, 12px label, centered, tabular-nums |
| Section Header | Centered title + flanking gold lines | text-transform: uppercase, letter-spacing: 0.1em, flex layout with gradient rules |
| Glass Card | backdrop-blur-8, bg-card/40, 1px border-gold/20, hover lift | All data cards, asset cards, metric cards use this |
| Data Cards | Multi-field grid layout, label (muted) + value (gold/foreground) | Hover: bg-card/50, border-gold/35, shadow |
| Button | transparent bg, gold border, gold text, uppercase | hover: bg-gold/10, shadow-gold/20 |
| Badge | bg-gold/10, border-gold/30, gold text, 12px uppercase | Status indicators, risk levels |
| Charts | glass-card bg, gold primary series, green/red for returns | 1px gold border, legend outside |
| Modal | 0.0 0 0/60% backdrop, 0.12 0.002 60 bg, glass-card styling | Gold close button, title uppercase |

## Component Patterns & Utilities

**Glassmorphism**: `.glass-card` — backdrop-blur(8px), bg-card/40, border-accent/20, hover lifts to bg-card/50 + box-shadow

**KPI Stats Strip**: `.stats-strip` — centered flex column, glass-card bg, `.stats-strip-value` (mono, clamp 2rem–3.5rem, gold text), `.stats-strip-label` (uppercase, 0.75rem, muted text)

**Section Header**: `.section-header` — flex row, uppercase, 0.1em tracking, flanking gradient gold lines (before/after pseudo-elements)

**Button (Gold)**: `.btn-gold` — transparent, gold border, gold text, uppercase, 0.05em tracking, hover bg-gold/10 + shadow

**Badge (Gold)**: `.badge-gold` — inline-flex, bg-gold/10, border-gold/30, gold text, 0.75rem, uppercase

## Motion & Transitions

Default smooth: `all 0.25s cubic-bezier(0.4, 0, 0.2, 1)`. Card hover lift (+2px), button state, nav highlights, glass layer depth. No bouncy/playful animations — purposeful state communication. Tab/modal fade-in, chart data slide-in.

## Information Density & Hierarchy

**Above-fold**: 10 executive KPIs (portfolio value, equity, debt, NAV, net income, cash flow, occupancy, receivables, yield, currency split) — all glass-card stats strips

**Mid-fold**: 6–8 performance metrics (IRR, LTV, DSCR, equity multiple, appreciation, cash-on-cash return) in glass-card grid

**Below-fold**: Asset cards, project pipeline, distributions, scenario analysis, geographic exposure, founder update

**Drill-down**: Property detail modal with full financial snapshot, distributions, docs, scenario specific to asset

## Constraints & Anti-Patterns

- No bright teals, purples, gradients, or decorative elements — institutional credibility non-negotiable
- Gold (#C4A84A) reserved for: CTAs, active nav states, value highlights, returns, equity metrics, borders at 20% opacity
- All numeric data in monospace with tabular-nums
- Spacing: 6px, 12px, 16px, 24px increments; dense information + premium breathing room
- WCAG AA minimum contrast on all text; higher for critical KPIs and numbers
- Charts: gold + green/red palette only; no rainbow
- Border opacity: 15–35% for subtlety; 20% as default
- Sidebar: never active indicator beyond 3px left bar + gold text
- Headers: always uppercase with letter-spacing (display font only)
- No gradients on backgrounds; use layered opacity and blur instead
