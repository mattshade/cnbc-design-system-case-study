const CONTEXT_GOALS = [
  { title: 'Brand Consistency', desc: 'A unified voice across all digital platforms.' },
  { title: 'Source of Truth', desc: 'A trusted, single reference point for designers.' },
  { title: 'Clear Specifications', desc: 'Reusable patterns and clear specs for engineering.' },
  { title: 'Quality Assurance', desc: 'A way for QA to validate against intended design.' },
] as const;

export const PRESENT_PROBLEM_CARDS = [
  {
    title: 'Unstable Foundations',
    presentDesc: 'Design debt accumulated because the visual language lacked a stable, scalable foundation.',
  },
  {
    title: 'Scattered References',
    presentDesc: 'References lived across Sketch, Illustrator, Figma, and undocumented shared drives.',
  },
  {
    title: 'No Shared Language',
    presentDesc: 'Design and engineering lacked a shared vocabulary for reusable UI patterns.',
  },
  {
    title: 'One-off Components',
    presentDesc: 'Patterns failed to scale across use cases, creating one-off component sprawl.',
  },
  {
    title: 'Missing Documentation',
    presentDesc: 'Usage guidance was inconsistent or missing, so implementation became subjective.',
  },
  {
    title: 'QA Ambiguity',
    presentDesc: 'QA had few reference points for UI accuracy, making regressions hard to catch.',
  },
] as const;

const APPROACH_DELIVERABLES = [
  'Auditing existing UI patterns to expose complexity',
  'Structuring a centralized Figma-based pattern library',
  'Defining semantic visual foundations (color, typography, grid)',
  'Partnering with engineering on Storybook integration',
  'Creating documentation for designers, engineers, and QA',
  'Establishing component taxonomy and naming logic',
] as const;

const REFLECTION_ITEMS = [
  'Deeper accessibility documentation built into specs',
  'Clearer, friction-free contribution workflows',
  'More automated design-to-code linting and checks',
  'Stronger versioning and automated release notes',
  'Tighter governance around deprecated legacy patterns',
  'Continued, granular analytics on component adoption',
] as const;

const REFLECTION_QUOTE =
  'A design system is not just a library of components — it is an operating model for quality. The real value is the shared language it creates between design, engineering, QA, and product.';

const OUTCOME_STATS = [
  { metric: '1,000+', label: 'Elements & Modules' },
  { metric: 'Shared', label: 'Figma Pattern Library' },
  { metric: '1:1', label: 'Storybook Integration' },
  { metric: 'Unified', label: 'Cross-functional Docs' },
  { metric: 'Data-led', label: 'Governance Model' },
  { metric: 'Multi-pod', label: 'Engineering Adoption' },
] as const;

function PresentTextHeader({
  label,
  title,
  center,
}: {
  label: string;
  title: string;
  center?: boolean;
}) {
  return (
    <div className={`present-text-header${center ? ' present-text-header--center' : ''}`}>
      <h2>{label}</h2>
      <h3>{title}</h3>
    </div>
  );
}

/** Context — lead copy + simple two-column goal list */
export function PresentContextSlide() {
  return (
    <div className="present-slide present-slide--text">
      <PresentTextHeader
        label="01. Context"
        title="The scattered landscape of a redesigned product"
      />
      <p className="present-text-lead">
        CNBC.com looked new, but the design language wasn&apos;t codified — teams solved similar UI
        problems in different ways. We needed a system spanning editorial, market data, subscription,
        and media without sacrificing consistency or speed.
      </p>
      <ul className="present-text-list present-text-list--2col">
        {CONTEXT_GOALS.map((item) => (
          <li key={item.title}>
            <strong>{item.title}</strong>
            <span>{item.desc}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Problem — kicker + two-column problem list */
export function PresentProblemSlide() {
  return (
    <div className="present-slide present-slide--text">
      <PresentTextHeader label="02. The Problem" title="Design debt as an organizational drag" />
      <p className="present-text-kicker">
        Teams couldn&apos;t move fast because they couldn&apos;t agree on what already existed.
      </p>
      <ul className="present-text-list present-text-list--2col">
        {PRESENT_PROBLEM_CARDS.map(({ title, presentDesc }) => (
          <li key={title}>
            <strong>{title}</strong>
            <span>{presentDesc}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Our Approach — narrative + deliverable list */
export function PresentApproachSlide() {
  return (
    <div className="present-slide present-slide--text">
      <PresentTextHeader
        label="03. Our Approach"
        title="Bridging design architecture and engineering practice"
      />
      <p className="present-text-lead">
        We approached this as product designers and systems thinkers — building a shared language
        for design, engineering, QA, and product. Frontend fluency meant designing for
        implementation: inventory, taxonomy, foundations, and a practical Figma-to-Storybook bridge.
      </p>
      <ul className="present-text-list present-text-list--2col">
        {APPROACH_DELIVERABLES.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

/** Impact — big metrics + summary */
export function PresentOutcomesSlide() {
  return (
    <div className="present-slide present-slide--text present-outcomes-present">
      <PresentTextHeader label="11. Impact" title="Systemic results" center />
      <div className="present-outcomes-stats">
        {OUTCOME_STATS.map((stat) => (
          <div key={stat.label} className="present-outcomes-stat">
            <div className="present-outcomes-stat__metric">{stat.metric}</div>
            <div className="present-outcomes-stat__label">{stat.label}</div>
          </div>
        ))}
      </div>
      <p className="present-text-lead present-text-lead--center">
        A centralized source of truth for CNBC.com — reducing ambiguity, aligning cross-functional
        teams, and accelerating high-quality delivery.
      </p>
    </div>
  );
}

/** Reflection — quote + improvement list */
export function PresentReflectionSlide() {
  return (
    <div className="present-slide present-slide--text">
      <PresentTextHeader label="12. Reflection" title="An operating model for quality" />
      <blockquote className="present-text-quote">&ldquo;{REFLECTION_QUOTE}&rdquo;</blockquote>
      <div className="present-reflection-next">
        <h4>What we&apos;d keep improving for the next iteration</h4>
        <ul className="present-text-list present-text-list--2col">
          {REFLECTION_ITEMS.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
