import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from 'lucide-react';
import { SLIDES } from '../data/slides';
import { usePresentationSync } from '../hooks/usePresentationSync';

type RemoteControlProps = {
  sessionId: string;
};

export function RemoteControl({ sessionId }: RemoteControlProps) {
  const { activeSlide, goNext, goPrev, goTo, totalSlides, currentSlide } =
    usePresentationSync(sessionId);

  useEffect(() => {
    document.documentElement.classList.add('dark');
  }, []);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50 font-sans flex flex-col select-none">
      <header className="px-6 py-5 border-b border-white/10 text-center shrink-0">
        <p className="text-xs text-zinc-500 uppercase tracking-widest mb-1">Remote Control</p>
        <h1 className="text-xl font-semibold text-white">{currentSlide.title}</h1>
        <p className="text-sm text-zinc-500 mt-1">
          Slide {activeSlide + 1} of {totalSlides}
        </p>
      </header>

      <div className="flex-1 flex flex-col items-center justify-center gap-6 p-6">
        <button
          onClick={goPrev}
          disabled={activeSlide === 0}
          className="w-full max-w-sm flex items-center justify-center gap-3 py-8 rounded-2xl bg-zinc-800 hover:bg-zinc-700 active:scale-[0.98] disabled:opacity-25 disabled:cursor-not-allowed transition-all text-lg font-medium"
        >
          <ChevronLeft size={28} />
          Previous
        </button>

        <button
          onClick={goNext}
          disabled={activeSlide === totalSlides - 1}
          className="w-full max-w-sm flex items-center justify-center gap-3 py-8 rounded-2xl bg-blue-600 hover:bg-blue-500 active:scale-[0.98] disabled:opacity-25 disabled:cursor-not-allowed transition-all text-lg font-medium"
        >
          Next
          <ChevronRight size={28} />
        </button>
      </div>

      <footer className="shrink-0 border-t border-white/10 p-4">
        <div className="flex items-center justify-between gap-2 mb-4">
          <button
            onClick={() => goTo(0)}
            disabled={activeSlide === 0}
            className="p-3 rounded-xl bg-zinc-800 hover:bg-zinc-700 disabled:opacity-25 transition-colors"
            aria-label="First slide"
          >
            <ChevronsLeft size={20} />
          </button>

          <div className="flex-1 flex gap-1 justify-center overflow-x-auto py-1">
            {SLIDES.map((slide, idx) => (
              <button
                key={slide.id}
                onClick={() => goTo(idx)}
                className={`shrink-0 w-8 h-8 rounded-lg text-xs font-medium transition-colors ${
                  activeSlide === idx
                    ? 'bg-blue-600 text-white'
                    : 'bg-zinc-800 text-zinc-400 hover:bg-zinc-700'
                }`}
              >
                {idx + 1}
              </button>
            ))}
          </div>

          <button
            onClick={() => goTo(totalSlides - 1)}
            disabled={activeSlide === totalSlides - 1}
            className="p-3 rounded-xl bg-zinc-800 hover:bg-zinc-700 disabled:opacity-25 transition-colors"
            aria-label="Last slide"
          >
            <ChevronsRight size={20} />
          </button>
        </div>

        <p className="text-center text-xs text-zinc-600">
          Session {sessionId} · Keep this window open while presenting
        </p>
      </footer>
    </div>
  );
}
