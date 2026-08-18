# DECISIONS.md — Uptime Pulse (Part 2: Premium Home Page)

## The product
Uptime Pulse is an invented product: uptime and status monitoring for small dev teams —
picked because the subject (pulses, live status, monitoring data) gives a real visual
and motion vocabulary to design around, instead of a generic SaaS placeholder.

## 1. Why this design approach over the obvious alternative I rejected
The obvious default here is a big centered headline + gradient blob + three feature
cards with icons. I rejected that because it doesn't *show* the product, it just
claims things about it. Instead the hero carries a live-feeling animated pulse strip,
and the first scroll section is a working mock of the actual dashboard tiles
(status pill, latency, hover-reveal sparkline) — so the "wow" moment is functional,
not decorative.

## 2. One trade-off under the time limit, and what I'd do with a real week
I shipped a single dark theme rather than a light/dark toggle. The brief says
"real dark-mode support if you attempt dark mode at all — half-dark is worse than
none," so rather than risk a half-finished toggle, I designed one theme dark by
default (it fits the "monitoring dashboard at night" mood anyway). With a real week
I'd add a genuine light theme with its own token set (not just inverted colors),
plus real backend-connected status data instead of static mock numbers, and
a proper on-call/incident timeline page linked from the "status page" feature.

## 3. Where I used AI tools, and what I verified/changed afterward
I used Claude to scaffold the HTML/CSS/JS in one pass from a design brief I wrote
(palette, type pairing, layout, signature element). I personally reviewed and
adjusted: the color contrast of the amber "degraded" state against the dark panel
background (initial version was too low-contrast), the mobile breakpoint at 390px
(nav links collapse, hero CTA spacing tightens), and removed an extra hover
animation on the feature cards that felt like decoration rather than a functional
micro-interaction, keeping only the sparkline reveal on the dashboard tiles.
I can walk through every CSS rule and the Konami-code listener line-by-line.
