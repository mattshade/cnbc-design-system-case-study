# CNBC Design System — Presenter Script

**Format:** Slide-by-slide spoken script for portfolio walkthrough or interview presentation  
**Slides:** 13 · **Suggested total time:** ~18–22 minutes (~90 seconds per slide, adjust as needed)  
**Tip:** Advance with arrow keys in Presentation Mode, or use Presenter Mode for notes + audience sync.

---

## Slide 1 — CNBC Design System
**Section label:** Hero · **Suggested time:** ~90 sec

Hi — thanks for having me. Today I'm going to walk you through the CNBC Design System, a project I led as Senior Interactive Designer at CNBC.

This wasn't just a component library. The goal was to build a shared design language for CNBC's digital products — editorial, market data, subscription, media — all under one roof.

As you can see on the right, this was a full visual system. And the quote at the bottom captures the intent: we wanted to reduce design debt, create consistency, and give every team a shared language for building CNBC's product experience.

That's the frame for everything that follows.

**Transition:** *"Let me set the scene for where we were when this work started."*

---

## Slide 2 — Context
**Section label:** 01. Context · **Subtitle:** The scattered landscape of a redesigned product · **Suggested time:** ~90 sec

So let me set the scene.

CNBC.com had recently gone through a major redesign. Visually, things looked new — but the design language itself hadn't been codified. There was no single source of truth. Teams were solving similar UI problems in different ways, across pages, modules, and workflows.

To actually mature the product, we needed a system that could span editorial, market data, subscription, and media experiences without sacrificing consistency or speed.

We defined four goals upfront: brand consistency across platforms, a trusted source of truth for designers, clear reusable specs for engineering, and a way for QA to validate against intended design.

Those four goals became our north star for every decision we made after this.

**Transition:** *"With that context in mind, here's what we were actually up against."*

---

## Slide 3 — The Problem
**Section label:** 02. The Problem · **Subtitle:** Design debt as an organizational drag · **Suggested time:** ~2 min

Here's what we were up against.

Design debt was accumulating fast because the visual language wasn't built on a stable, scalable foundation. References were scattered everywhere — Sketch files, Illustrator assets, Figma files, undocumented Google Drives. There was no shared vocabulary between design and engineering.

That meant one-off components everywhere. Patterns that worked in one context didn't scale to another. And documentation was either inconsistent or missing entirely.

QA had it especially hard — without a reference system, catching visual regressions was mostly subjective guesswork.

So the problem wasn't "we need prettier buttons." The problem was organizational. Teams couldn't move fast because they couldn't agree on what already existed.

**Transition:** *"So how did we approach solving that? This is where our approach came in."*

---

## Slide 4 — Our Approach
**Section label:** 03. Our Approach · **Subtitle:** Bridging design architecture and engineering practice · **Suggested time:** ~2 min

We approached this as both product designers and systems thinkers. Our focus wasn't just organizing components — it was creating a shared language that could help designers, engineers, QA, and product all make better decisions, faster.

Frontend fluency was a big part of that. I designed with implementation in mind from day one — not handing off static mocks and hoping for the best.

Concretely, that meant six things: auditing existing UI patterns to expose complexity; structuring a centralized Figma library; defining semantic foundations for color, type, and grid; partnering with engineering on Storybook integration; building documentation that worked for every discipline — not just designers; and establishing component taxonomy and naming logic.

The through-line was turning scattered patterns into a cohesive system teams could actually use in their daily work.

**Transition:** *"The first step — before we designed anything new — was inventory."*

---

## Slide 5 — Inventory Before Invention
**Section label:** 04. Inventory · **Suggested time:** ~90 sec

Before we designed anything new, we had to understand what already existed. And I mean really understand it.

We cataloged pages, modules, cards, text styles, and one-off variations across the entire CNBC ecosystem. Some of this was physical — we literally printed and grouped components on boards to see redundancies side by side.

We also broke pages into discrete cutouts — pulling apart layouts to categorize what was foundational, what was an element, and what was a true one-off.

This was unglamorous work, but it was essential. And I want to be clear about the goal here: we weren't trying to make a prettier library. We were trying to expose the hidden complexity of the product — and turn that complexity into something teams could actually navigate.

**Transition:** *"Once we understood what existed, we needed a language to talk about it."*

---

## Slide 6 — Creating a Shared Language
**Section label:** 05. Taxonomy · **Suggested time:** ~2 min

Once we understood what existed, we needed a language to talk about it.

We organized everything into a hierarchy: Foundations, Elements, Components, Modules, Templates, and Product Surfaces. Similar patterns got grouped together. Redundancies became visible. And we established strict naming conventions to support future growth.

The naming construct diagram on the right is a good example — the same logic that governed Figma layer names also governed React component names. That alignment between design and engineering was intentional, and it saved us countless hours in handoff.

The structure diagram shows how those foundations compound upward — from atomic tokens into complex product modules.

With the language defined, we could rebuild the visual foundations with confidence.

**Transition:** *"Those foundations are what I'll walk through next."*

---

## Slide 7 — Design Foundations
**Section label:** 06. Foundations · **Subtitle:** Design foundations built to scale · **Suggested time:** ~90 sec

A good foundation isn't just visually consistent — it has to be memorable, teachable, and scalable.

For color, we moved to a predictable zero-to-one-hundred tonal range system. Instead of subjective names like "light concrete," we used semantic scales — Blue-10, Blue-50, Blue-90. Engineers could infer values without asking. Designers could pick shades with confidence.

For spatial rhythm, we tokenized spacing, grids, typography scales, and surface treatments. That eliminated a lot of the pixel-pushing ambiguity that slows down design-to-engineering handoffs.

These weren't aesthetic choices in isolation — they were rulesets designed to scale across breakpoints and product surfaces.

**Transition:** *"With foundations in place, we built the centralized Figma library."*

---

## Slide 8 — The Figma Pattern Library
**Section label:** 07. The Source of Truth · **Suggested time:** ~90 sec

The Figma Pattern Library became our centralized source of truth — and we treated it as a living product, not a static file.

Designers used it to evolve the visual language holistically. Engineers cross-checked layout, color, and variants against it. QA compared live implementations to approved UI states. And product teams reviewed existing patterns before requesting net-new designs.

What you're seeing in the drilldown screenshot is the depth of that library. This wasn't a shallow set of buttons and inputs — it was a structured environment that mirrored how the codebase was organized.

Over time, it became the default starting point for new feature work across the org.

**Transition:** *"But a design system that only lives in Figma isn't really a system — it's an artifact. That's where Storybook came in."*

---

## Slide 9 — Connecting Design to Code
**Section label:** 08. Implementation · **Suggested time:** ~2 min

Design systems that only live in Figma aren't really systems — they're artifacts. My frontend background helped me think about this as a working product, not just a design deliverable.

Storybook was part of the architecture from the start. It functioned as a living UI explorer — principles, rulesets, and code examples all in one place.

Engineers and QA could test component states, hover effects, and responsive behavior independently of the main application build. And we embedded Figma references directly inside Storybook, which closed the gap between static design intent and coded execution.

The goal was simple: make the system usable in the messy reality of product development — not just in a pristine Figma file.

**Transition:** *"So how does this actually scale into real product surfaces?"*

---

## Slide 10 — From Elements to Product Surfaces
**Section label:** 09. Scalability · **Suggested time:** ~90 sec

Working at the atomic level exposed redundancies — but it also let us design components that were genuinely flexible.

On the left, you can see how atomic elements combine into complex, data-dense financial product surfaces. On the right, the Lede Card module is a good proof point — it's a dense newsroom component built entirely from systemic tokens and nested components. Nothing custom, nothing one-off.

This is how the system scales. Newsroom modules, market data widgets, subscription flows — they all compound from the same foundations without disrupting the underlying architecture.

That was the test we cared about: not "does the library look good," but "can real product teams ship real features with it."

**Transition:** *"Building the system was half the battle. Keeping it adopted and healthy was the other half."*

---

## Slide 11 — Governance, Analytics & Adoption
**Section label:** 10. Operations · **Suggested time:** ~2 min

A design system is only as good as its adoption. So we built governance into the model from the beginning.

We used Figma's Design System Analytics to track component insert rates and library detachments. That replaced assumptions with data — we could see which components teams actually relied on, and which ones they were ignoring or detaching from.

That fed directly into maintenance. Low-use areas got targeted for deprecation or redesign. And when we needed to prove ROI to stakeholders, we had adoption data across agile pods — not just anecdotes.

Governance became an ongoing product practice: managing deprecations, shipping updates, and keeping the system current — rather than a one-time cleanup effort.

**Transition:** *"So what did we actually deliver?"*

---

## Slide 12 — Systemic Results
**Section label:** 11. Impact · **Suggested time:** ~90 sec

So what did we actually deliver?

Over a thousand elements and modules, a shared Figma Pattern Library, one-to-one Storybook integration, unified documentation across disciplines, a data-led governance model, and adoption across multiple engineering pods.

The impact was systemic. We created a centralized source of truth for CNBC.com. Consistency improved across product surfaces. Ambiguity went down. And teams had a shared reference point that accelerated high-quality delivery.

These aren't vanity metrics — they reflect a system that teams actually adopted and used in production.

**Transition:** *"I'll close with a few reflections on what this work taught me."*

---

## Slide 13 — Reflection
**Section label:** 12. Reflection · **Suggested time:** ~2 min

I'll close with this.

This project reinforced something I believe deeply: a design system is not just a library of components. It's an operating model for quality. The real value is the shared language it creates between design, engineering, QA, and product.

When the system is clear, teams move faster — because they spend less time debating what already exists, and more time solving the right product problems.

If I were starting the next iteration today, I'd push harder on accessibility documentation built into specs, clearer contribution workflows, more automated design-to-code checks, and stronger versioning with release notes.

But the foundation is solid. And I'm proud of what this team built.

Thanks — happy to take questions.

---

## Quick Reference — Slide Order

| # | ID | Title |
|---|-----|-------|
| 1 | hero | CNBC Design System |
| 2 | context | Context |
| 3 | problem | The Problem |
| 4 | role | Our Approach |
| 5 | audit | Inventory Before Invention |
| 6 | taxonomy | Creating a Shared Language |
| 7 | foundations | Design Foundations |
| 8 | library | The Figma Pattern Library |
| 9 | storybook | Connecting Design to Code |
| 10 | architecture | From Elements to Product Surfaces |
| 11 | governance | Governance, Analytics & Adoption |
| 12 | outcomes | Systemic Results |
| 13 | reflection | Reflection |

## Presentation Notes

- **Presenter Mode:** Opens a notes window (`?mode=presenter`) synced with the audience view (`?mode=present`).
- **Local presentation:** Use the "Presentation Mode" button or arrow keys to advance.
- **Pacing:** Slides 3, 4, 6, 9, and 11 are content-heavy — allow extra time if the audience is engaged.
- **Q&A:** After slide 13, common follow-ups: your specific role vs. team, engineering partnership model, metrics on adoption, and what you'd do differently with more time or resources.
