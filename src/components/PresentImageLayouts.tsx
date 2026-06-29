import clsx from 'clsx';
import { twMerge } from 'tailwind-merge';

const cn = (...inputs: (string | undefined | false)[]) => twMerge(clsx(inputs));

export function PresentCompactHeader({
  label,
  title,
  center,
}: {
  label: string;
  title: string;
  center?: boolean;
}) {
  return (
    <div className={cn('present-slide-header present-compact-header', center && 'present-slide-header--center')}>
      <h2 className="text-sm text-blue-400 font-mono tracking-widest uppercase">{label}</h2>
      <h3 className="font-semibold text-white">{title}</h3>
    </div>
  );
}

type PresentFigureProps = {
  src: string;
  alt: string;
  caption?: string;
  pair?: boolean;
};

function PresentFigure({ src, alt, caption, pair }: PresentFigureProps) {
  return (
    <figure
      className={cn(
        'present-figure present-figure--fill min-h-0',
        pair && 'present-figure--pair-fill'
      )}
    >
      <div className="present-figure-frame">
        <img src={src} alt={alt} className="present-img" loading="eager" decoding="async" />
      </div>
      {caption && <figcaption className="present-figure-caption">{caption}</figcaption>}
    </figure>
  );
}

/** Compact header + single image filling remaining stage height */
export function PresentImageFirstSlide({
  label,
  title,
  src,
  alt,
  caption,
  className,
}: {
  label: string;
  title: string;
  src: string;
  alt: string;
  caption?: string;
  className?: string;
}) {
  return (
    <div className={cn('present-slide present-slide--image present-img-first', className)}>
      <PresentCompactHeader label={label} title={title} />
      <div className="present-img-first__stage">
        <PresentFigure src={src} alt={alt} caption={caption} />
      </div>
    </div>
  );
}

/** Compact header + two side-by-side images filling stage */
export function PresentImagePairSlide({
  label,
  title,
  images,
  className,
}: {
  label: string;
  title: string;
  images: [PresentFigureProps, PresentFigureProps];
  className?: string;
}) {
  return (
    <div className={cn('present-slide present-slide--image present-img-pair', className)}>
      <PresentCompactHeader label={label} title={title} />
      <div className="present-img-pair__stage">
        {images.map((img) => (
          <PresentFigure key={img.src} {...img} pair />
        ))}
      </div>
    </div>
  );
}

/** Hero: title block + dominant collage image */
export function PresentHeroImageSlide({
  title,
  subtitle,
  meta,
  src,
  alt,
}: {
  title: string;
  subtitle?: string;
  meta: { company: string; product: string; role: string };
  src: string;
  alt: string;
}) {
  return (
    <div className="present-slide present-slide--image present-hero-img">
      <div className="present-hero-img__bar">
        <div className="present-hero-img__intro">
          <span className="present-hero-img__badge">Design Systems Case Study</span>
          <h1 className="present-hero-img__title">{title}</h1>
          {subtitle && <p className="present-hero-img__subtitle">{subtitle}</p>}
        </div>
        <dl className="present-hero-img__meta-grid">
          <div>
            <dt>Company</dt>
            <dd>{meta.company}</dd>
          </div>
          <div>
            <dt>Product</dt>
            <dd>{meta.product}</dd>
          </div>
          <div>
            <dt>Role</dt>
            <dd>{meta.role}</dd>
          </div>
        </dl>
      </div>
      <div className="present-hero-img__stage">
        <PresentFigure src={src} alt={alt} />
      </div>
    </div>
  );
}
