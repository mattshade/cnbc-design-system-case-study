export type Slide = {
  id: string;
  title: string;
  notes: string;
};

export const SLIDES: Slide[] = [
  {
    id: 'hero',
    title: 'CNBC Design System',
    notes: `Hi — thanks for having me. Today I'm going to walk you through the CNBC Design System, a project I led as Senior Interactive Designer at CNBC.

This wasn't just a component library. The goal was to build a shared design language for CNBC's digital products — editorial, market data, subscription, media — all under one roof.

As you can see on the right, this was a full visual system. And the quote at the bottom captures the intent: we wanted to reduce design debt, create consistency, and give every team a shared language for building CNBC's product experience.

That's the frame for everything that follows.`,
  },
  {
    id: 'context',
    title: 'Context',
    notes: `So let me set the scene.

CNBC.com had recently gone through a major redesign. Visually, things looked new — but the design language itself hadn't been codified. There was no single source of truth. Teams were solving similar UI problems in different ways, across pages, modules, and workflows.

To actually mature the product, we needed a system that could span all of those experiences without sacrificing consistency or speed.

We defined four goals upfront: brand consistency across platforms, a trusted source of truth for designers, clear reusable specs for engineering, and a way for QA to validate against intended design.

Those four goals became our north star for every decision we made after this.`,
  },
  {
    id: 'problem',
    title: 'The Problem',
    notes: `Here's what we were up against.

Design debt was accumulating fast because the visual language wasn't built on a stable, scalable foundation. References were scattered everywhere — Sketch files, Illustrator assets, Figma files, undocumented Google Drives. There was no shared vocabulary between design and engineering.

That meant one-off components everywhere. Patterns that worked in one context didn't scale to another. And documentation was either inconsistent or missing entirely.

QA had it especially hard — without a reference system, catching visual regressions was mostly subjective guesswork.

So the problem wasn't "we need prettier buttons." The problem was organizational. Teams couldn't move fast because they couldn't agree on what already existed.`,
  },
  {
    id: 'role',
    title: 'Our Approach',
    notes: `We approached this as both product designers and systems thinkers. Our focus wasn't just organizing components — it was creating a shared language that could help designers, engineers, QA, and product all make better decisions, faster.

Frontend fluency was a big part of that. We designed with implementation in mind from day one — not handing off static mocks and hoping for the best.

Concretely, that meant: auditing existing UI patterns to expose complexity, structuring a centralized Figma library, defining semantic foundations for color, type, and grid, partnering with engineering on Storybook integration, and building documentation that worked for every discipline — not just designers.

The through-line was turning scattered patterns into a cohesive system teams could actually use in their daily work.`,
  },
  {
    id: 'audit',
    title: 'Inventory Before Invention',
    notes: `Before we designed anything new, we had to understand what already existed. And I mean really understand it.

We cataloged pages, modules, cards, text styles, and one-off variations across the entire CNBC ecosystem. Some of this was physical — we literally printed and grouped components on boards to see redundancies side by side.

We also broke pages into discrete cutouts — pulling apart layouts to categorize what was foundational, what was an element, and what was a true one-off.

This was unglamorous work, but it was essential. And I want to be clear about the goal here: we weren't trying to make a prettier library. We were trying to expose the hidden complexity of the product — and turn that complexity into something teams could actually navigate.`,
  },
  {
    id: 'taxonomy',
    title: 'Creating a Shared Language',
    notes: `Once we understood what existed, we needed a language to talk about it.

We organized everything into a hierarchy: Foundations, Elements, Components, Modules, Templates, and Product Surfaces. Similar patterns got grouped together. Redundancies became visible. And we established strict naming conventions to support future growth.

The naming construct diagram on the right is a good example — the same logic that governed Figma layer names also governed React component names. That alignment between design and engineering was intentional, and it saved us countless hours in handoff.

The structure diagram shows how those foundations compound upward — from atomic tokens into complex product modules.

With the language defined, we could rebuild the visual foundations with confidence.`,
  },
  {
    id: 'foundations',
    title: 'Design Foundations',
    notes: `A good foundation isn't just visually consistent — it has to be memorable, teachable, and scalable.

For color, we moved to a predictable zero-to-one-hundred tonal range system. Instead of subjective names like "light concrete," we used semantic scales — Blue-10, Blue-50, Blue-90. Engineers could infer values without asking. Designers could pick shades with confidence.

For spatial rhythm, we tokenized spacing, grids, typography scales, and surface treatments. That eliminated a lot of the pixel-pushing ambiguity that slows down design-to-engineering handoffs.

These weren't aesthetic choices in isolation — they were rulesets designed to scale across breakpoints and product surfaces.`,
  },
  {
    id: 'library',
    title: 'The Figma Pattern Library',
    notes: `The Figma Pattern Library became our centralized source of truth — and we treated it as a living product, not a static file.

Designers used it to evolve the visual language holistically. Engineers cross-checked layout, color, and variants against it. QA compared live implementations to approved UI states. And product teams reviewed existing patterns before requesting net-new designs.

What you're seeing in the drilldown screenshot is the depth of that library. This wasn't a shallow set of buttons and inputs — it was a structured environment that mirrored how the codebase was organized.

Over time, it became the default starting point for new feature work across the org.`,
  },
  {
    id: 'storybook',
    title: 'Connecting Design to Code',
    notes: `Design systems that only live in Figma aren't really systems — they're artifacts. My frontend background helped me think about this as a working product, not just a design deliverable.

Storybook was part of the architecture from the start. It functioned as a living UI explorer — principles, rulesets, and code examples all in one place.

Engineers and QA could test component states, hover effects, and responsive behavior independently of the main application build. And we embedded Figma references directly inside Storybook, which closed the gap between static design intent and coded execution.

The goal was simple: make the system usable in the messy reality of product development — not just in a pristine Figma file.`,
  },
  {
    id: 'architecture',
    title: 'From Elements to Product Surfaces',
    notes: `Working at the atomic level exposed redundancies — but it also let us design components that were genuinely flexible.

On the left, you can see how atomic elements combine into complex, data-dense financial product surfaces. On the right, the Lede Card module is a good proof point — it's a dense newsroom component built entirely from systemic tokens and nested components. Nothing custom, nothing one-off.

This is how the system scales. Newsroom modules, market data widgets, subscription flows — they all compound from the same foundations without disrupting the underlying architecture.

That was the test we cared about: not "does the library look good," but "can real product teams ship real features with it."`,
  },
  {
    id: 'governance',
    title: 'Governance, Analytics & Adoption',
    notes: `A design system is only as good as its adoption. So we built governance into the model from the beginning.

We used Figma's Design System Analytics to track component insert rates and library detachments. That replaced assumptions with data — we could see which components teams actually relied on, and which ones they were ignoring or detaching from.

That fed directly into maintenance. Low-use areas got targeted for deprecation or redesign. And when we needed to prove ROI to stakeholders, we had adoption data across agile pods — not just anecdotes.

Governance became an ongoing product practice: managing deprecations, shipping updates, and keeping the system current — rather than a one-time cleanup effort.`,
  },
  {
    id: 'outcomes',
    title: 'Systemic Results',
    notes: `So what did we actually deliver?

Over a thousand elements and modules, a shared Figma Pattern Library, one-to-one Storybook integration, unified documentation across disciplines, a data-led governance model, and adoption across multiple engineering pods.

The impact was systemic. We created a centralized source of truth for CNBC.com. Consistency improved across product surfaces. Ambiguity went down. And teams had a shared reference point that accelerated high-quality delivery.

These aren't vanity metrics — they reflect a system that teams actually adopted and used in production.`,
  },
  {
    id: 'reflection',
    title: 'Reflection',
    notes: `I'll close with this.

This project reinforced something I believe deeply: a design system is not just a library of components. It's an operating model for quality. The real value is the shared language it creates between design, engineering, QA, and product.

When the system is clear, teams move faster — because they spend less time debating what already exists, and more time solving the right product problems.

If I were starting the next iteration today, I'd push harder on accessibility documentation built into specs, clearer contribution workflows, more automated design-to-code checks, and stronger versioning with release notes.

But the foundation is solid. And I'm proud of what this team built.

Thanks — happy to take questions.`,
  },
];

export const SLIDE_IDS = SLIDES.map((s) => s.id);

export function getSlideIndex(id: string): number {
  return SLIDES.findIndex((s) => s.id === id);
}

export function getSlide(id: string): Slide | undefined {
  return SLIDES.find((s) => s.id === id);
}
