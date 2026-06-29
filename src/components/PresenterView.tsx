import { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Copy,
  Check,
  ExternalLink,
  Clock,
  Monitor,
  Smartphone,
} from 'lucide-react';
import { SLIDES } from '../data/slides';
import {
  buildPresentationUrl,
  usePresentationSync,
} from '../hooks/usePresentationSync';

function cn(...classes: (string | false | undefined)[]) {
  return classes.filter(Boolean).join(' ');
}

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2, '0')}`;
}

type PresenterViewProps = {
  sessionId: string;
};

export function PresenterView({ sessionId }: PresenterViewProps) {
  const { activeSlide, goNext, goPrev, goTo, totalSlides, currentSlide, nextSlide } =
    usePresentationSync(sessionId);
  const [copied, setCopied] = useState<'audience' | 'remote' | null>(null);
  const [elapsed, setElapsed] = useState(0);
  const [timerRunning, setTimerRunning] = useState(true);

  const audienceUrl = buildPresentationUrl('present', sessionId);
  const remoteUrl = buildPresentationUrl('remote', sessionId);

  useEffect(() => {
    document.documentElement.classList.add('dark');
  }, []);

  useEffect(() => {
    if (!timerRunning) return;
    const id = setInterval(() => setElapsed((e) => e + 1), 1000);
    return () => clearInterval(id);
  }, [timerRunning]);

  const copyUrl = async (url: string, type: 'audience' | 'remote') => {
    await navigator.clipboard.writeText(url);
    setCopied(type);
    setTimeout(() => setCopied(null), 2000);
  };

  const openWindow = (url: string, name: string) => {
    window.open(url, name, 'noopener,noreferrer');
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50 font-sans flex flex-col">
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-zinc-900/80 backdrop-blur-md shrink-0">
        <div>
          <h1 className="text-lg font-semibold text-white">Presenter View</h1>
          <p className="text-xs text-zinc-500 mt-0.5">
            Session <span className="font-mono text-zinc-400">{sessionId}</span>
          </p>
        </div>

        <div className="flex items-center gap-4">
          <button
            onClick={() => setTimerRunning(!timerRunning)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-sm transition-colors"
          >
            <Clock size={14} className="text-zinc-400" />
            <span className="font-mono tabular-nums">{formatTime(elapsed)}</span>
          </button>

          <span className="text-sm text-zinc-400">
            Slide{' '}
            <span className="text-white font-medium">
              {activeSlide + 1} / {totalSlides}
            </span>
          </span>
        </div>
      </header>

      {/* Setup instructions */}
      <div className="px-6 py-3 border-b border-white/5 bg-blue-950/30 shrink-0">
        <p className="text-sm text-zinc-300">
          <span className="font-medium text-white">How to present:</span> keep this window on your screen for notes and controls.
          Click <span className="text-blue-300">Open Audience Window</span> and share that window in Zoom or on a second monitor.
          Navigate here — the audience view follows automatically.
        </p>
      </div>

      {/* Window controls */}
      <div className="px-6 py-3 border-b border-white/5 bg-zinc-900/40 flex flex-wrap gap-3 shrink-0">
        <button
          onClick={() => openWindow(audienceUrl, 'cnbc-audience')}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-500 rounded-lg text-sm font-medium transition-colors"
        >
          <Monitor size={16} />
          Open Audience Window
          <span className="text-blue-200 text-xs">(share this in Zoom)</span>
        </button>

        <button
          onClick={() => openWindow(remoteUrl, 'cnbc-remote')}
          className="flex items-center gap-2 px-4 py-2 bg-zinc-800 hover:bg-zinc-700 rounded-lg text-sm font-medium transition-colors"
        >
          <Smartphone size={16} />
          Open Remote Control
        </button>

        <button
          onClick={() => copyUrl(audienceUrl, 'audience')}
          className="flex items-center gap-2 px-3 py-2 bg-zinc-800/50 hover:bg-zinc-800 rounded-lg text-xs text-zinc-400 transition-colors"
        >
          {copied === 'audience' ? <Check size={14} className="text-green-400" /> : <Copy size={14} />}
          Copy audience URL
        </button>

        <button
          onClick={() => copyUrl(remoteUrl, 'remote')}
          className="flex items-center gap-2 px-3 py-2 bg-zinc-800/50 hover:bg-zinc-800 rounded-lg text-xs text-zinc-400 transition-colors"
        >
          {copied === 'remote' ? <Check size={14} className="text-green-400" /> : <Copy size={14} />}
          Copy remote URL
        </button>

        <a
          href={audienceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1 px-3 py-2 text-xs text-zinc-500 hover:text-zinc-300 transition-colors ml-auto"
        >
          <ExternalLink size={12} />
          Preview audience
        </a>
      </div>

      {/* Main content */}
      <div className="flex-1 grid lg:grid-cols-2 gap-0 min-h-0">
        {/* Speaker notes */}
        <div className="flex flex-col border-r border-white/10 min-h-0">
          <div className="px-6 py-4 border-b border-white/5 shrink-0">
            <p className="text-xs text-blue-400 font-mono uppercase tracking-widest mb-1">
              Speaker Notes
            </p>
            <h2 className="text-2xl font-semibold text-white">{currentSlide.title}</h2>
          </div>
          <div className="flex-1 overflow-y-auto px-6 py-6">
            <div className="prose prose-invert prose-lg max-w-none">
              {currentSlide.notes.split('\n\n').map((paragraph, i) => (
                <p key={i} className="text-zinc-300 leading-relaxed mb-4 text-base">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>

        {/* Current + next slide preview */}
        <div className="flex flex-col min-h-0 bg-zinc-900/30">
          <div className="flex-1 flex flex-col p-6 gap-4 min-h-0">
            <div className="flex-1 flex flex-col min-h-0">
              <p className="text-xs text-zinc-500 uppercase tracking-wider mb-2 shrink-0">
                Now showing
              </p>
              <div className="flex-1 rounded-xl border border-white/10 bg-zinc-900 p-6 flex flex-col justify-center min-h-0">
                <span className="text-4xl font-bold text-white/20 mb-2">
                  {String(activeSlide + 1).padStart(2, '0')}
                </span>
                <h3 className="text-xl font-medium text-white">{currentSlide.title}</h3>
                <p className="text-sm text-zinc-500 mt-2 font-mono">{currentSlide.id}</p>
              </div>
            </div>

            {nextSlide && (
              <div className="shrink-0">
                <p className="text-xs text-zinc-500 uppercase tracking-wider mb-2">Up next</p>
                <div className="rounded-lg border border-white/5 bg-zinc-900/50 p-4 flex items-center gap-4">
                  <span className="text-2xl font-bold text-white/10">
                    {String(activeSlide + 2).padStart(2, '0')}
                  </span>
                  <div>
                    <h4 className="text-sm font-medium text-zinc-300">{nextSlide.title}</h4>
                    <p className="text-xs text-zinc-600 font-mono">{nextSlide.id}</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Navigation footer */}
      <footer className="shrink-0 border-t border-white/10 bg-zinc-900/80 backdrop-blur-md px-6 py-4">
        <div className="flex items-center justify-between gap-4">
          <button
            onClick={goPrev}
            disabled={activeSlide === 0}
            className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronLeft size={18} />
            Previous
          </button>

          <div className="flex gap-1.5 flex-wrap justify-center max-w-xl">
            {SLIDES.map((slide, idx) => (
              <button
                key={slide.id}
                onClick={() => goTo(idx)}
                title={slide.title}
                className={cn(
                  'w-2.5 h-2.5 rounded-full transition-all duration-200',
                  activeSlide === idx
                    ? 'bg-blue-400 w-8'
                    : 'bg-zinc-600 hover:bg-zinc-400'
                )}
                aria-label={`Go to slide ${idx + 1}: ${slide.title}`}
              />
            ))}
          </div>

          <button
            onClick={goNext}
            disabled={activeSlide === totalSlides - 1}
            className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          >
            Next
            <ChevronRight size={18} />
          </button>
        </div>

        <p className="text-center text-xs text-zinc-600 mt-3">
          Arrow keys, Space, or remote control advance slides across all windows
        </p>
      </footer>
    </div>
  );
}
