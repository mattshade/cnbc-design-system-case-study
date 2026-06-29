import React, { useState, useEffect, useLayoutEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Layers, 
  BookOpen, 
  Terminal, 
  PenTool, 
  Activity,
  ArrowRight,
  MonitorPlay,
  Presentation,
  X
} from 'lucide-react';
import clsx from 'clsx';
import { twMerge } from 'tailwind-merge';
import { PresenterView } from './components/PresenterView';
import { RemoteControl } from './components/RemoteControl';
import { SlideShell } from './components/SlideShell';
import {
  PresentHeroImageSlide,
  PresentImageFirstSlide,
  PresentImagePairSlide,
} from './components/PresentImageLayouts';
import {
  PresentApproachSlide,
  PresentContextSlide,
  PresentOutcomesSlide,
  PresentProblemSlide,
  PresentReflectionSlide,
} from './components/PresentTextLayouts';
import { SLIDE_IDS } from './data/slides';
import {
  buildPresentationUrl,
  generateSessionId,
  getModeFromUrl,
  getSessionFromUrl,
  usePresentationSync,
} from './hooks/usePresentationSync';

function cn(...inputs: (string | undefined | null | false)[]) {
  return twMerge(clsx(inputs));
}

// Data and Images
const IMAGES = {
  hero: '/images/6684539f10d3d323f631dcc2_ds-cover-2.webp',
  audit1: '/images/6684668761008b03ce7b4423_IMG_8344-p-800.webp',
  audit2: '/images/6684668796adcf42113a2cc8_IMG_8345-p-800.webp',
  cutout: '/images/668466877f5ed3896b04bab7_Cutout-p-800.webp',
  structure: '/images/66846d85b905a1b8c9223e4c_ds-structure-1.webp',
  naming: '/images/6684710bdfcacca43866f5b0_name-construct.webp',
  colors: '/images/66848c3ead3ec50d0c7dcc6e_ds-colors.webp',
  grid: '/images/668ee55dbe2556b71eaeb38f_ds-grid.webp',
  figmaStats: '/images/66849d3f7bb2a5176425ba13_figma-stats.webp',
  storybook: '/images/66849b462380e376d2af109c_storybook.webp',
  figmaDrilldown: '/images/6684824ae3ef9db052cc831d_figma-drilldown.webp',
  systemUsecase: '/images/6684a6dced5e6888bac7762c_system-usecase.webp',
  ledeCard: '/images/668ee68fac5fcd85bae431bc_lede-card.webp',
  gsLog: '/images/668462b5ea822d59fd79c330_gs-log.webp',
};

const PROBLEM_CARDS = [
  {
    Icon: Layers,
    title: 'Unstable Foundations',
    desc: 'Design debt accumulated rapidly because the visual language was not built on a stable, scalable foundation.',
  },
  {
    Icon: PenTool,
    title: 'Scattered References',
    desc: 'Design references were scattered across Sketch, Illustrator, Figma, and undocumented Google Drives.',
  },
  {
    Icon: Terminal,
    title: 'No Shared Language',
    desc: 'Designers and engineers lacked a shared vocabulary for describing and building reusable UI patterns.',
  },
  {
    Icon: Activity,
    title: 'One-off Components',
    desc: 'Existing patterns did not scale across old and new use cases, leading to a sprawl of one-off components.',
  },
  {
    Icon: BookOpen,
    title: 'Missing Documentation',
    desc: 'Usage guidance was either inconsistent or entirely missing, leading to subjective implementation.',
  },
  {
    Icon: MonitorPlay,
    title: 'QA Ambiguity',
    desc: 'QA had limited reference points for checking UI accuracy, making visual regressions difficult to catch.',
  },
] as const;

const GOVERNANCE_POINTS = [
  {
    title: 'Data-Informed Maintenance',
    body: 'Usage data highlighted which components were highly valuable and which were ignored. Low-use areas were targeted for deprecation or redesign.',
    presentLead: 'Usage data showed what to maintain, deprecate, or redesign.',
  },
  {
    title: 'Proving ROI',
    body: "Analytics allowed us to prove the system's value to stakeholders by tracking library adoption across disparate agile pods.",
    presentLead: 'Analytics proved system value through adoption across agile pods.',
  },
  {
    title: 'Continuous Governance',
    body: 'Governance became an ongoing product practice—managing deprecations and updates—rather than a one-time cleanup effort.',
    presentLead: 'Governance became ongoing practice—not a one-time cleanup.',
  },
] as const;

function PresentSlideHeader({ label, title, lead, center }: { label: string; title: string; lead?: string; center?: boolean }) {
  return (
    <div className={cn("present-slide-header", center && "present-slide-header--center")}>
      <h2 className="text-sm text-blue-400 font-mono tracking-widest uppercase">{label}</h2>
      <h3 className="font-semibold text-white">{title}</h3>
      {lead && <p className="present-slide-lead">{lead}</p>}
    </div>
  );
}

function ImageArtifact({ src, alt, caption, presentCaption, className, expandable, onExpand, presentationMode, presentSize = 'default' }: { 
  src: string, 
  alt: string, 
  caption?: string,
  presentCaption?: string,
  className?: string, 
  expandable?: boolean,
  onExpand?: (src: string) => void,
  presentationMode?: boolean,
  presentSize?: 'default' | 'lg' | 'xl' | 'hero' | 'pair',
}) {
  return (
    <figure className={cn(
      "flex flex-col gap-3",
      presentationMode && "gap-0 present-figure",
      presentationMode && presentSize !== 'default' && `present-figure--${presentSize}`,
      className
    )}>
      <div 
        className={cn(
          "overflow-hidden rounded-xl border border-white/10 bg-white/5 p-2 backdrop-blur-sm transition-all duration-300",
          presentationMode && "p-1 rounded-lg border-white/15 bg-zinc-900/40",
          expandable && "cursor-zoom-in hover:border-blue-500/50 hover:bg-white/10"
        )}
        onClick={() => expandable && onExpand?.(src)}
      >
        <img
          src={src}
          alt={alt}
          className="w-full h-auto rounded-lg object-contain present-img"
          loading="lazy"
        />
      </div>
      {caption && !presentationMode && (
        <figcaption className="text-sm text-zinc-400 border-l-2 border-zinc-700 pl-3">
          {caption}
        </figcaption>
      )}
      {presentationMode && presentCaption && (
        <figcaption className="present-figure-caption">{presentCaption}</figcaption>
      )}
    </figure>
  );
}

function Section({ id, children, presentationMode, isActive }: { id: string, children: React.ReactNode, presentationMode: boolean, isActive?: boolean }) {
  return (
    <section 
      id={id} 
      className={cn(
        "w-full max-w-6xl mx-auto px-6 py-24 md:py-32 flex flex-col",
        presentationMode && "h-dvh max-h-dvh min-h-dvh min-h-0 max-w-none snap-start snap-always py-0 px-0 overflow-hidden"
      )}
    >
      {presentationMode ? (
        <div className="flex-1 min-h-0 h-full w-full flex flex-col overflow-hidden">
          <SlideShell isActive={isActive ?? false}>{children}</SlideShell>
        </div>
      ) : (
        children
      )}
    </section>
  );
}

function AppRouter() {
  const mode = getModeFromUrl();
  const sessionFromUrl = getSessionFromUrl();
  const sessionId = sessionFromUrl ?? generateSessionId();

  useEffect(() => {
    if (!mode || sessionFromUrl) return;
    const url = new URL(window.location.href);
    url.searchParams.set('session', sessionId);
    window.history.replaceState({}, '', url.toString());
  }, [mode, sessionFromUrl, sessionId]);

  if (mode === 'presenter') {
    return <PresenterView sessionId={sessionId} />;
  }
  if (mode === 'remote') {
    return <RemoteControl sessionId={sessionId} />;
  }

  return <CaseStudyApp audienceMode={mode === 'present'} sessionId={sessionId} />;
}

function CaseStudyApp({ audienceMode, sessionId }: { audienceMode: boolean; sessionId: string }) {
  const [presentationMode, setPresentationMode] = useState(audienceMode);
  const [localActiveSection, setLocalActiveSection] = useState(0);
  const [zoomedImage, setZoomedImage] = useState<string | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const sync = usePresentationSync(sessionId, presentationMode && !audienceMode);
  const sections = SLIDE_IDS;
  const isSynced = audienceMode || presentationMode;
  const activeSection = isSynced ? sync.activeSlide : localActiveSection;
  const setActiveSection = isSynced ? sync.goTo : setLocalActiveSection;

  const startPresenterMode = () => {
    const session = generateSessionId();
    window.open(buildPresentationUrl('presenter', session), 'cnbc-presenter');
  };

  const isPresenting = presentationMode || audienceMode;
  const showPresentationChrome = presentationMode && !audienceMode;
  const onExpand = isPresenting ? undefined : setZoomedImage;

  useEffect(() => {
    if (!presentationMode || isSynced) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        setLocalActiveSection(prev => Math.min(prev + 1, sections.length - 1));
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        setLocalActiveSection(prev => Math.max(prev - 1, 0));
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [presentationMode, isSynced, sections.length]);

  useLayoutEffect(() => {
    if (!isPresenting) return;

    const scrollToActiveSlide = () => {
      const container = scrollContainerRef.current;
      const slideEl = document.getElementById(sections[activeSection]);
      if (!container || !slideEl) return;
      container.scrollTo({ top: slideEl.offsetTop, behavior: 'auto' });
    };

    scrollToActiveSlide();
    const raf = requestAnimationFrame(scrollToActiveSlide);
    const retry = window.setTimeout(scrollToActiveSlide, 150);

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(retry);
    };
  }, [activeSection, isPresenting, sections]);

  useEffect(() => {
    if (!audienceMode) return;
    scrollContainerRef.current?.focus({ preventScroll: true });
  }, [audienceMode]);

  useEffect(() => {
    document.documentElement.classList.add('dark');
    if (isPresenting) {
      document.documentElement.classList.add('present-mode');
    } else {
      document.documentElement.classList.remove('present-mode');
    }
    return () => {
      document.documentElement.classList.remove('present-mode');
    };
  }, [isPresenting]);

  useEffect(() => {
    if (zoomedImage || isPresenting) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [zoomedImage, isPresenting]);

  const slideProps = (id: string) => ({
    id,
    presentationMode: isPresenting,
    isActive: sections[activeSection] === id,
  });

  return (
    <div className={cn(
      "min-h-screen bg-zinc-950 text-zinc-50 font-sans selection:bg-blue-500/30",
      isPresenting ? "present-mode h-dvh max-h-dvh overflow-hidden" : "overflow-x-hidden"
    )}>
      
      {/* Presentation controls — hidden in audience mode (Zoom share window) */}
      {!audienceMode && (
        <div className="fixed top-6 right-6 z-50 flex gap-2">
          <button 
            onClick={startPresenterMode}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-500 backdrop-blur-md border border-blue-500/30 rounded-full text-sm font-medium transition-all"
          >
            <Presentation size={16} /> Presenter Mode
          </button>
          <button 
            onClick={() => setPresentationMode(!presentationMode)}
            className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/10 rounded-full text-sm font-medium transition-all"
          >
            {presentationMode ? (
              <><X size={16} /> Exit Presentation</>
            ) : (
              <><MonitorPlay size={16} /> Presentation Mode</>
            )}
          </button>
        </div>
      )}

      {/* Progress Indicator — local presentation only, not audience window */}
      <AnimatePresence>
        {showPresentationChrome && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex gap-2 p-2 bg-zinc-900/80 backdrop-blur-md rounded-full border border-white/10"
          >
            {sections.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveSection(idx)}
                className={cn(
                  "w-2 h-2 rounded-full transition-all duration-300",
                  activeSection === idx ? "bg-blue-400 w-6" : "bg-zinc-600 hover:bg-zinc-400"
                )}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <div
        ref={scrollContainerRef}
        tabIndex={audienceMode ? 0 : undefined}
        aria-label={audienceMode ? 'Presentation slides' : undefined}
        className={cn(
          isPresenting ? "h-dvh overflow-y-auto snap-y snap-mandatory overscroll-none outline-none" : ""
        )}
      >
        
        {/* 1. Hero Section */}
        <Section {...slideProps('hero')}>
          {isPresenting ? (
            <PresentHeroImageSlide
              title="CNBC Design System"
              subtitle="Building a scalable design language for CNBC's digital products."
              meta={{ company: 'CNBC', product: 'CNBC.com', role: 'Sr. Interactive Designer' }}
              src={IMAGES.hero}
              alt="CNBC Design System Hero Collage"
            />
          ) : (
          <>
          <div className="present-slide present-slide-hero grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20 text-sm font-medium tracking-wide">
                <Layers size={14} /> Design Systems Case Study
              </div>
              <h1 className="text-5xl md:text-7xl font-semibold tracking-tight text-white leading-[1.1]">
                CNBC Design System
              </h1>
              <p className="text-xl md:text-2xl text-zinc-400 leading-relaxed font-light">
                Building a scalable design language for CNBC’s digital products.
              </p>
              
              <div className="grid grid-cols-2 gap-x-8 gap-y-6 pt-8 border-t border-white/10">
                <div>
                  <div className="text-xs text-zinc-500 uppercase tracking-wider mb-1">Company</div>
                  <div className="font-medium text-zinc-200">CNBC</div>
                </div>
                <div>
                  <div className="text-xs text-zinc-500 uppercase tracking-wider mb-1">Product</div>
                  <div className="font-medium text-zinc-200">CNBC.com</div>
                </div>
                <div className="col-span-2">
                  <div className="text-xs text-zinc-500 uppercase tracking-wider mb-1">Role</div>
                  <div className="font-medium text-zinc-200">Senior Interactive Designer</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <ImageArtifact 
                src={IMAGES.hero} 
                alt="CNBC Design System Hero Collage" 
                className="shadow-2xl shadow-blue-900/20 transform rotate-2 hover:rotate-0 transition-transform duration-700"
                expandable
                onExpand={onExpand}
              />
              <div className="absolute -inset-4 bg-gradient-to-tr from-blue-500/20 to-transparent -z-10 blur-3xl opacity-50 mix-blend-screen" />
            </div>
          </div>
          <div className="mt-24 p-8 md:p-12 bg-zinc-900/50 border border-white/5 rounded-2xl relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <h2 className="text-2xl md:text-3xl font-medium leading-snug text-zinc-100 relative z-10">
              “A design system built to reduce design debt, create consistency, and give teams a shared language for building CNBC’s digital product experience.”
            </h2>
          </div>
          </>
          )}
        </Section>

        {/* 2. Context Section */}
        <Section {...slideProps('context')}>
          {isPresenting ? (
            <PresentContextSlide />
          ) : (
          <div className="present-slide present-slide-context">
            <PresentSlideHeader
              label="01. Context"
              title="The scattered landscape of a redesigned product"
            />
            <div className="prose prose-invert prose-lg max-w-none text-zinc-400 space-y-6 mt-6">
              <p>
                CNBC.com was operating with a mix of new and legacy interface patterns. The product had recently been redesigned, but the design language had not yet been codified into a strong, shared foundation. As a result, teams were solving similar problems in different ways across pages, modules, and workflows.
              </p>
              <p>
                To mature the product, the organization needed a system that could span editorial, market data, subscription, and media experiences without sacrificing consistency or speed.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 gap-6 mt-12">
              {[
                { title: 'Brand Consistency', desc: 'A unified voice across all digital platforms.' },
                { title: 'Source of Truth', desc: 'A trusted, single reference point for designers.' },
                { title: 'Clear Specifications', desc: 'Reusable patterns and clear specs for engineering.' },
                { title: 'Quality Assurance', desc: 'A way for QA to validate against intended design.' }
              ].map((item, i) => (
                <div key={i} className="p-6 bg-zinc-900/50 rounded-xl border border-white/5">
                  <h4 className="text-white font-medium mb-2">{item.title}</h4>
                  <p className="text-zinc-500 text-sm leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
          )}
        </Section>

        {/* 3. Problem Section */}
        <Section {...slideProps('problem')}>
          {isPresenting ? (
            <PresentProblemSlide />
          ) : (
          <div className="present-slide present-slide-problem">
          <h2 className="text-sm text-blue-400 font-mono tracking-widest uppercase mb-4">02. The Problem</h2>
          <h3 className="text-4xl md:text-5xl font-semibold mb-12 text-white">Design debt as an organizational drag</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {PROBLEM_CARDS.map(({ Icon, title, desc }, i) => (
              <div key={i} className="p-8 bg-zinc-900 rounded-2xl border border-white/5 hover:border-blue-500/30 transition-colors">
                <div className="w-12 h-12 bg-blue-500/10 text-blue-400 rounded-lg flex items-center justify-center mb-6">
                  <Icon />
                </div>
                <h4 className="text-xl font-medium text-white mb-3">{title}</h4>
                <p className="text-zinc-400 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
          </div>
          )}
        </Section>

        {/* 4. Our Approach Section */}
        <Section {...slideProps('role')}>
          {isPresenting ? (
            <PresentApproachSlide />
          ) : (
          <div className="present-slide present-slide-role grid lg:grid-cols-2 gap-16">
            <div>
              <PresentSlideHeader
                label="03. Our Approach"
                title="Bridging design architecture and engineering practice"
              />
              <div className="prose prose-invert prose-lg text-zinc-400 mt-6">
                <p className="present-slide-lead !mt-0">
                  I approached this as both a product designer and systems thinker — building a shared language for design, engineering, QA, and product.
                </p>
                <p>
                  My frontend fluency allowed me to design with implementation in mind. The work required rigorous inventory, semantic taxonomy, robust visual foundations, and a practical bridge between Figma and Storybook. I helped turn scattered patterns into a cohesive, highly usable product system.
                </p>
              </div>
            </div>
            <div className="flex flex-col justify-center gap-4">
              {[
                "Auditing existing UI patterns to expose complexity",
                "Structuring a centralized Figma-based pattern library",
                "Defining semantic visual foundations (color, typography, grid)",
                "Partnering with engineering on Storybook integration",
                "Creating documentation for designers, engineers, and QA",
                "Establishing component taxonomy and naming logic"
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-4 p-4 rounded-xl hover:bg-zinc-900 transition-colors">
                  <div className="mt-1 flex-shrink-0 w-6 h-6 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400">
                    <ArrowRight size={14} />
                  </div>
                  <span className="text-zinc-300 font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>
          )}
        </Section>

        {/* 5. System Audit Section */}
        <Section {...slideProps('audit')}>
          {isPresenting ? (
            <PresentImagePairSlide
              label="04. Inventory"
              title="Inventory before invention"
              images={[
                {
                  src: IMAGES.audit1,
                  alt: 'UI components grouped on a board',
                  caption: 'Physical audits grouped similar modules to expose redundancies.',
                },
                {
                  src: IMAGES.audit2,
                  alt: 'Component cutouts',
                  caption: 'Page cutouts categorized foundations, elements, and modules.',
                },
              ]}
            />
          ) : (
          <div className="present-slide present-slide-audit">
          <div className="mb-12 max-w-3xl">
            <PresentSlideHeader
              label="04. Inventory"
              title="Inventory before invention"
            />
            <p className="text-xl text-zinc-400 mt-6">
              Before designing new components, the first step was to understand the reality of what already existed. We cataloged pages, modules, cards, text styles, and one-off variations across the entire CNBC ecosystem.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <ImageArtifact 
              src={IMAGES.audit1} 
              alt="UI components grouped on a board" 
              caption="Early physical audits grouping similar UI modules by behavior and layout to expose redundancies."
              expandable
              onExpand={onExpand}
            />
            <ImageArtifact 
              src={IMAGES.audit2} 
              alt="Component cutouts" 
              caption="Breaking down pages into discrete cutouts to categorize foundations, elements, and modules."
              expandable
              onExpand={onExpand}
            />
          </div>
          <div className="p-8 bg-blue-900/10 border border-blue-500/20 rounded-2xl text-center mt-12">
            <p className="text-blue-100 font-medium text-xl">
              “The goal was not a prettier library — it was exposing hidden complexity and turning it into a system teams could use.”
            </p>
          </div>
          </div>
          )}
        </Section>

        {/* 6. Taxonomy Section */}
        <Section {...slideProps('taxonomy')}>
          {isPresenting ? (
            <PresentImageFirstSlide
              label="05. Taxonomy"
              title="Creating a shared language"
              src={IMAGES.naming}
              alt="Naming construct diagram"
              caption="Naming logic aligned Figma layers with React component names."
            />
          ) : (
          <div className="present-slide present-slide-taxonomy grid lg:grid-cols-12 gap-16 items-center">
            <div className="lg:col-span-5">
              <PresentSlideHeader
                label="05. Taxonomy"
                title="Creating a shared language"
              />
              <div className="prose prose-invert text-zinc-400 space-y-4 mt-6">
                <p>
                  Components were categorized by type, purpose, and reusable attributes. Similar patterns were grouped to expose redundancies, and components were broken down to their atomic elements.
                </p>
                <p>
                  We established strict naming conventions to support future growth. This taxonomy helped teams understand which patterns were foundational, which were variants, and which were true one-off exceptions.
                </p>
              </div>
              <div className="flex flex-col gap-3 mt-8">
                {['Foundation', 'Elements', 'Components', 'Modules', 'Templates', 'Product Surfaces'].map((step, i) => (
                  <div key={i} className="flex items-center gap-4 font-medium text-zinc-300 text-sm">
                    <div className="w-8 h-8 rounded bg-zinc-800 flex items-center justify-center text-zinc-500">{i+1}</div>
                    {step}
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:col-span-7 space-y-8">
              <ImageArtifact 
                src={IMAGES.naming} 
                alt="Naming construct diagram" 
                caption="A structured taxonomy and naming logic ensured consistency across Figma layers and React components."
                expandable
                onExpand={onExpand}
              />
              <ImageArtifact 
                src={IMAGES.structure} 
                alt="Design System Structure" 
                caption="Mapping the relationship between core foundations and complex product modules."
                expandable
                onExpand={onExpand}
              />
            </div>
          </div>
          )}
        </Section>

        {/* 7. Foundations Section */}
        <Section {...slideProps('foundations')}>
          {isPresenting ? (
            <PresentImagePairSlide
              label="06. Foundations"
              title="Design foundations built to scale"
              images={[
                {
                  src: IMAGES.colors,
                  alt: 'Color tonal system',
                  caption: 'Tonal color system (Blue-10 → Blue-90) — predictable for engineers.',
                },
                {
                  src: IMAGES.grid,
                  alt: 'Grid system documentation',
                  caption: 'Tokenized grids and spacing for consistent cross-breakpoint rhythm.',
                },
              ]}
            />
          ) : (
          <div className="present-slide present-slide-foundations">
          <div className="max-w-3xl mb-12">
            <PresentSlideHeader
              label="06. Foundations"
              title="Design foundations built to scale"
            />
            <p className="text-xl text-zinc-400 mt-6">
              A good foundation is not just visually consistent. It has to be memorable, teachable, and scalable. We rebuilt the core visual language around robust rulesets.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-8">
              <ImageArtifact 
                src={IMAGES.colors} 
                alt="Color tonal system" 
                caption="The color foundation utilized a predictable 0–100 tonal range system rather than arbitrary subjective names."
                expandable
                onExpand={onExpand}
              />
              <div className="prose prose-invert text-zinc-400">
                <h4 className="text-white text-lg font-medium mb-2">Tonal Color Architecture</h4>
                <p>
                  The system used a semantic tonal range (e.g., Blue-10, Blue-50, Blue-90). Incremental naming was infinitely more durable and easier for engineers to predict than legacy names like "light concrete."
                </p>
              </div>
            </div>
            <div className="space-y-8">
              <ImageArtifact 
                src={IMAGES.grid} 
                alt="Grid system documentation" 
                caption="Comprehensive grid and spacing logic to enforce rhythmic, consistent layouts across breakpoints."
                expandable
                onExpand={onExpand}
              />
              <div className="prose prose-invert text-zinc-400">
                <h4 className="text-white text-lg font-medium mb-2">Spatial Rhythm</h4>
                <p>
                  Spacing, grids, typography scales, and surface treatments were tokenized to eliminate pixel-pushing ambiguity during design-to-engineering handoffs.
                </p>
              </div>
            </div>
          </div>
          </div>
          )}
        </Section>

        {/* 8. Pattern Library Section */}
        <Section {...slideProps('library')}>
          {isPresenting ? (
            <PresentImageFirstSlide
              label="07. The Source of Truth"
              title="The Figma Pattern Library"
              src={IMAGES.figmaDrilldown}
              alt="Figma pattern library drilldown"
              caption="Centralized, version-controlled components — a living product, not a static file."
            />
          ) : (
          <div className="present-slide present-slide-library grid lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              <ImageArtifact 
                src={IMAGES.figmaDrilldown} 
                alt="Figma pattern library drilldown" 
                caption="The Figma library served as a living organism for designers, structured identically to the engineering codebase."
                className="shadow-2xl shadow-blue-900/20"
                expandable
                onExpand={onExpand}
              />
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="text-sm text-blue-400 font-mono tracking-widest uppercase mb-4">07. The Source of Truth</h2>
              <h3 className="text-4xl md:text-5xl font-semibold mb-6 text-white">The Figma Pattern Library</h3>
              <div className="prose prose-invert text-zinc-400 space-y-4">
                <p>
                  The Pattern Library became the centralized, version-controlled environment where designers accessed the latest CNBC components. It was designed as a living product rather than a static file.
                </p>
                <ul className="list-disc pl-5 space-y-2 mt-4 text-zinc-300 marker:text-blue-500">
                  <li>Designers evolved the visual language holistically.</li>
                  <li>Engineers cross-checked layout, color, and variants.</li>
                  <li>QA compared implementations against approved UI states.</li>
                  <li>Product teams reviewed existing patterns before requesting new net-new designs.</li>
                </ul>
              </div>
            </div>
          </div>
          )}
        </Section>

        {/* 9. Storybook Integration Section */}
        <Section {...slideProps('storybook')}>
          {isPresenting ? (
            <PresentImageFirstSlide
              label="08. Implementation"
              title="Connecting design to code"
              src={IMAGES.storybook}
              alt="Storybook UI component explorer"
              caption="Storybook housed docs, props, and interactive states alongside code."
            />
          ) : (
          <div className="present-slide present-slide-storybook">
          <div className="text-center max-w-4xl mx-auto mb-16">
            <h2 className="text-sm text-blue-400 font-mono tracking-widest uppercase mb-4">08. Implementation</h2>
            <h3 className="text-4xl md:text-6xl font-semibold mb-6 text-white">Connecting design to code</h3>
            <p className="text-xl text-zinc-400 font-light">
              “My frontend background helped me think about the design system as a working product, not just a design artifact. The goal was to make the system usable in the messy reality of product development.”
            </p>
          </div>
          
          <div className="relative w-full max-w-5xl mx-auto">
            <div className="absolute inset-0 bg-blue-500/10 blur-3xl -z-10 rounded-[3rem]" />
            <ImageArtifact 
              src={IMAGES.storybook} 
              alt="Storybook UI component explorer" 
              caption="Storybook integration brought Figma patterns to life, housing documentation, props, and interactive states side-by-side."
              className="rounded-2xl border border-white/10 shadow-2xl bg-zinc-900 overflow-hidden"
              expandable
              onExpand={onExpand}
            />
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto mt-16">
            <div>
              <h4 className="text-white font-medium mb-3">Living Documentation</h4>
              <p className="text-zinc-400 text-sm">Storybook functioned as a UI explorer. It housed principles, rulesets, and code examples, ensuring the design system existed in reality, not just in Figma.</p>
            </div>
            <div>
              <h4 className="text-white font-medium mb-3">Interactive Testing</h4>
              <p className="text-zinc-400 text-sm">Engineers and QA could test component states, hover effects, and responsive behaviors independently of the main application build.</p>
            </div>
            <div>
              <h4 className="text-white font-medium mb-3">Bridging the Gap</h4>
              <p className="text-zinc-400 text-sm">We embedded Figma references directly within Storybook, closing the gap between static design intent and coded execution.</p>
            </div>
          </div>
          </div>
          )}
        </Section>

        {/* 10. Component Architecture Section */}
        <Section {...slideProps('architecture')}>
          {isPresenting ? (
            <PresentImagePairSlide
              label="09. Scalability"
              title="From elements to product surfaces"
              images={[
                {
                  src: IMAGES.systemUsecase,
                  alt: 'System applied to product surfaces',
                  caption: 'Atomic elements forming data-dense financial product surfaces.',
                },
                {
                  src: IMAGES.ledeCard,
                  alt: 'Lede card module breakdown',
                  caption: 'Lede Card built from systemic tokens and nested components.',
                },
              ]}
            />
          ) : (
          <div className="present-slide present-slide-architecture">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-sm text-blue-400 font-mono tracking-widest uppercase mb-4">09. Scalability</h2>
              <h3 className="text-4xl md:text-5xl font-semibold mb-6 text-white">From elements to product surfaces</h3>
              <p className="text-lg text-zinc-400 mb-8">
                Working at the smallest atomic level exposed redundancies and allowed us to design highly flexible components. By compounding these elements, the system could support complex newsroom and market data modules without disrupting the underlying architecture.
              </p>
              
              <div className="space-y-4">
                <ImageArtifact 
                  src={IMAGES.systemUsecase} 
                  alt="System applied to product surfaces" 
                  caption="Atomic elements combining to form complex, data-dense financial product surfaces."
                  expandable
                  onExpand={onExpand}
                />
              </div>
            </div>
            <div>
              <ImageArtifact 
                src={IMAGES.ledeCard} 
                alt="Lede card module breakdown" 
                caption="A complex 'Lede Card' module constructed entirely from systemic foundational tokens and nested components."
                className="lg:-mt-12"
                expandable
                onExpand={onExpand}
              />
            </div>
          </div>
          </div>
          )}
        </Section>

        {/* 11. Governance and Growth Section */}
        <Section {...slideProps('governance')}>
          {isPresenting ? (
            <PresentImageFirstSlide
              label="10. Operations"
              title="Governance, analytics, and adoption"
              src={IMAGES.figmaStats}
              alt="Figma usage analytics"
              caption="Tracking insert rates and detachments to find friction and gaps."
            />
          ) : (
          <div className="present-slide present-slide-governance">
          <div className="max-w-3xl mb-12">
            <PresentSlideHeader
              label="10. Operations"
              title="Governance, analytics, and adoption"
            />
            <p className="text-xl text-zinc-400 mt-6">
              A system is only as good as its adoption. We leveraged Figma’s Design System Analytics to transition from assumptions to data-driven governance.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <ImageArtifact 
              src={IMAGES.figmaStats} 
              alt="Figma usage analytics" 
              caption="Monitoring component insert rates and library detachments to identify areas of friction or missing features."
              expandable
              onExpand={onExpand}
            />
            <div className="space-y-6">
              {GOVERNANCE_POINTS.map((point) => (
              <div key={point.title} className="p-6 rounded-xl bg-zinc-900 border border-zinc-800">
                <h4 className="text-white font-medium mb-2">{point.title}</h4>
                <p className="text-zinc-400 text-sm">{point.body}</p>
              </div>
              ))}
            </div>
          </div>
          </div>
          )}
        </Section>

        {/* 12. Outcomes Section */}
        <Section {...slideProps('outcomes')}>
          {isPresenting ? (
            <PresentOutcomesSlide />
          ) : (
          <div className="present-slide present-slide-outcomes">
          <PresentSlideHeader
            label="11. Impact"
            title="Systemic results"
            center
          />
          
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-8 mb-16 mt-8">
            {[
              { metric: "1,000+", label: "Elements & Modules" },
              { metric: "Shared", label: "Figma Pattern Library" },
              { metric: "1:1", label: "Storybook Integration" },
              { metric: "Unified", label: "Cross-functional Docs" },
              { metric: "Data-led", label: "Governance Model" },
              { metric: "Multi-pod", label: "Engineering Adoption" }
            ].map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex flex-col items-center justify-center p-8 bg-zinc-900/50 rounded-2xl border border-white/5 text-center"
              >
                <div className="text-3xl md:text-4xl font-semibold text-white mb-2">{stat.metric}</div>
                <div className="text-sm text-zinc-400 uppercase tracking-wider">{stat.label}</div>
              </motion.div>
            ))}
          </div>

          <div className="max-w-4xl mx-auto prose prose-invert text-zinc-400 text-center prose-lg">
            <p>
              The design system created a centralized source of truth for CNBC.com, drastically improving consistency across product surfaces. It reduced ambiguity, gave cross-functional teams a shared reference point, and served as an adopted foundation that accelerated high-quality product delivery.
            </p>
          </div>
          </div>
          )}
        </Section>

        {/* 13. Reflection Section */}
        <Section {...slideProps('reflection')}>
          {isPresenting ? (
            <PresentReflectionSlide />
          ) : (
          <div className="present-slide present-slide-reflection">
          <div className="max-w-4xl mx-auto bg-zinc-900 border border-white/10 p-10 md:p-16 rounded-3xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-10">
              <Layers size={200} />
            </div>
            <h2 className="text-sm text-blue-400 font-mono tracking-widest uppercase mb-6 relative z-10">12. Reflection</h2>
            <h3 className="text-2xl md:text-3xl font-medium leading-relaxed text-zinc-100 mb-10 relative z-10">
              “This project reinforced that a design system is not just a library of components. It is an operating model for quality. The real value comes from the shared language it creates between design, engineering, QA, and product. When the system is clear, teams move faster because they spend less time debating what already exists and more time solving the right product problems.”
            </h3>
            
            <div className="border-t border-white/10 pt-10 mt-10 relative z-10">
              <h4 className="text-white font-medium mb-6 text-lg">What I would keep improving for the next iteration:</h4>
              <ul className="grid sm:grid-cols-2 gap-4">
                {[
                  "Deeper accessibility documentation built into specs",
                  "Clearer, friction-free contribution workflows",
                  "More automated design-to-code linting and checks",
                  "Stronger versioning and automated release notes",
                  "Tighter governance around deprecated legacy patterns",
                  "Continued, granular analytics on component adoption"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-zinc-400 text-sm">
                    <div className="mt-1 flex-shrink-0 w-1.5 h-1.5 rounded-full bg-blue-500" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          </div>
          )}
        </Section>

        {!presentationMode && !audienceMode && (
          <footer className="py-12 border-t border-white/10 text-center text-zinc-500 text-sm">
            <p>© Matt Shade</p>
          </footer>
        )}

      </div>

      {/* Image Zoom Overlay */}
      <AnimatePresence>
        {zoomedImage && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setZoomedImage(null)}
            className="fixed inset-0 z-[100] bg-zinc-950/90 backdrop-blur-xl flex items-center justify-center p-6 md:p-12 cursor-zoom-out"
          >
            <motion.img 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              src={zoomedImage} 
              alt="Zoomed view" 
              className="max-w-full max-h-full object-contain rounded-xl shadow-2xl border border-white/10"
            />
            <button className="absolute top-8 right-8 text-white/50 hover:text-white transition-colors">
              <X size={32} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default AppRouter;
