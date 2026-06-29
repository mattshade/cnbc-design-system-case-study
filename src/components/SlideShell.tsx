import {
  useCallback,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';

type SlideShellProps = {
  children: ReactNode;
  isActive?: boolean;
};

type Measured = {
  scale: number;
  contentW: number;
  contentH: number;
};

const INITIAL: Measured = { scale: 1, contentW: 0, contentH: 0 };
const SCALE_BUFFER = 0.98;
const MAX_UPSCALE = 1.08;

function computeScale(availableW: number, availableH: number, contentW: number, contentH: number) {
  const fitScale = Math.min(availableW / contentW, availableH / contentH);
  if (fitScale < 1) return fitScale * SCALE_BUFFER;
  if (fitScale > 1.008) return Math.min(fitScale, MAX_UPSCALE);
  return 1;
}

export function SlideShell({ children, isActive = false }: SlideShellProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const measuringRef = useRef(false);
  const [isImageSlide, setIsImageSlide] = useState(false);
  const [measured, setMeasured] = useState<Measured>(INITIAL);

  const measure = useCallback(() => {
    const stage = stageRef.current;
    const content = contentRef.current;
    if (!stage || !content || measuringRef.current) return;

    const availableW = stage.clientWidth;
    const availableH = stage.clientHeight;
    if (availableW < 1 || availableH < 1) return;

    const layoutSlide = Boolean(
      content.querySelector('.present-slide--image, .present-slide--text')
    );
    setIsImageSlide(layoutSlide);

    measuringRef.current = true;
    try {
      if (layoutSlide) {
        content.style.width = '';
        content.style.minHeight = '';
        setMeasured({ scale: 1, contentW: availableW, contentH: availableH });
        return;
      }

      content.style.width = `${availableW}px`;
      void content.offsetHeight;
      const contentW = availableW;
      const contentH = Math.max(content.scrollHeight, content.offsetHeight);
      if (contentW < 1 || contentH < 1) return;

      const scale = computeScale(availableW, availableH, contentW, contentH);
      setMeasured({ scale, contentW, contentH });
    } finally {
      measuringRef.current = false;
    }
  }, []);

  useLayoutEffect(() => {
    measure();
    const timers = [50, 200, 600, 1200].map((ms) => window.setTimeout(measure, ms));

    const ro = new ResizeObserver(() => measure());
    if (stageRef.current) ro.observe(stageRef.current);
    if (contentRef.current) ro.observe(contentRef.current);

    const images = contentRef.current?.querySelectorAll('img') ?? [];
    images.forEach((img) => {
      ro.observe(img);
      if (!img.complete) img.addEventListener('load', measure);
    });

    const section = stageRef.current?.closest('section');
    const scroller = section?.parentElement;
    scroller?.addEventListener('scroll', measure, { passive: true });
    window.addEventListener('resize', measure);

    return () => {
      timers.forEach(window.clearTimeout);
      ro.disconnect();
      scroller?.removeEventListener('scroll', measure);
      window.removeEventListener('resize', measure);
      images.forEach((img) => img.removeEventListener('load', measure));
    };
  }, [measure, children, isActive]);

  const { scale, contentW, contentH } = measured;
  const hasMeasure = contentW > 0 && contentH > 0;
  const appliesScale = !isImageSlide && hasMeasure && Math.abs(scale - 1) > 0.003;

  return (
    <div className="slide-shell w-full min-h-0 box-border flex flex-col flex-1 self-stretch h-full">
      <div
        ref={stageRef}
        className="slide-shell-stage flex-1 min-h-0 w-full flex items-stretch justify-center overflow-hidden"
      >
        <div
          className="slide-shell-scaler flex flex-col flex-shrink-0 w-full min-h-0 flex-1 h-full"
          style={
            isImageSlide
              ? undefined
              : hasMeasure
                ? {
                    width: contentW,
                    height: contentH,
                    transform: appliesScale ? `scale(${scale})` : undefined,
                    transformOrigin: 'center center',
                  }
                : undefined
          }
        >
          <div
            ref={contentRef}
            className="slide-shell-content min-w-0 min-h-0 flex-1 flex flex-col h-full w-full"
            style={
              isImageSlide
                ? undefined
                : hasMeasure
                  ? { width: contentW, minHeight: contentH }
                  : undefined
            }
          >
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
