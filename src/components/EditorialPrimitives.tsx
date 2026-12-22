import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Utensils } from 'lucide-react';

interface RevealProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
}

export function Reveal({ children, className = '', delayMs = 0 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={delayMs ? { transitionDelay: `${delayMs}ms` } : undefined}
      className={`reveal-base ${visible ? 'reveal-visible' : ''} ${className}`}
    >
      {children}
    </div>
  );
}

interface SafeEditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  focalPosition?: string;
  eager?: boolean;
  fallbackTitle?: string;
  cursorLabel?: string;
}

export function SafeEditorialImage({
  src,
  alt,
  className = '',
  focalPosition = 'object-center',
  eager = false,
  fallbackTitle = 'Miniature Culinary Craft',
  cursorLabel,
}: SafeEditorialImageProps) {
  const [errored, setErrored] = useState(false);

  if (errored || !src) {
    return (
      <div
        className={`w-full h-full flex flex-col items-center justify-center bg-[#34231F] text-[#F5EBD6] p-6 text-center ${className}`}
      >
        <Utensils className="w-6 h-6 text-[#F4CE65]" aria-hidden="true" />
        <p className="mt-2 font-editorial text-lg font-bold text-[#FFF9EE]">{fallbackTitle}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      referrerPolicy="no-referrer"
      data-cursor-label={cursorLabel}
      onError={() => setErrored(true)}
      className={`w-full h-full object-cover ${focalPosition} ${className}`}
    />
  );
}

export function CustomCursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string>('');
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return;

    setEnabled(true);

    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;
    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      const target = e.target as HTMLElement | null;
      const cursorTarget = target?.closest('[data-cursor-label]') as HTMLElement | null;
      const nextLabel = cursorTarget?.getAttribute('data-cursor-label') ?? '';
      setLabel((prev) => (prev === nextLabel ? prev : nextLabel));
    };

    const onLeave = () => {
      targetX = -120;
      targetY = -120;
      setLabel('');
    };

    const tick = () => {
      currentX += (targetX - currentX) * 0.22;
      currentY += (targetY - currentY) * 0.22;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div
      ref={ringRef}
      aria-hidden="true"
      className={`pointer-events-none fixed top-0 left-0 z-[90] flex items-center justify-center rounded-full transition-[width,height,background-color,border-color] duration-150 ${
        label
          ? 'w-16 h-16 bg-[#EF624B] text-[#FFF9EE] border border-[#FFF9EE]/40 shadow-lg'
          : 'w-7 h-7 border border-[#EF624B]/70 bg-transparent'
      }`}
    >
      {label ? (
        <span className="text-[10px] font-bold tracking-[0.12em] uppercase text-[#FFF9EE]">
          {label}
        </span>
      ) : null}
    </div>
  );
}

/* Handcrafted Miniature Culinary Vector Vignettes */
export function MiniaturePuchkaIllustration({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 96 96" fill="none" aria-hidden="true" className={className}>
      <circle cx="48" cy="48" r="44" stroke="#F4CE65" strokeWidth="1" strokeDasharray="3 4" opacity="0.45" />
      {/* Brass shot cup */}
      <path d="M32 52 H64 L59 80 H37 Z" fill="#F4CE65" stroke="#201A19" strokeWidth="2" />
      <ellipse cx="48" cy="52" rx="16" ry="4.5" fill="#D4A63B" stroke="#201A19" strokeWidth="2" />
      {/* Crisp miniature puchka sphere */}
      <circle cx="48" cy="36" r="16" fill="#E8A948" stroke="#201A19" strokeWidth="2" />
      {/* Stuffed hollow opening */}
      <ellipse cx="48" cy="25" rx="7" ry="4" fill="#34231F" />
      {/* Pomegranate & mint garnish */}
      <circle cx="45" cy="24" r="2.2" fill="#EF624B" />
      <circle cx="51" cy="25" r="2" fill="#EF624B" />
      <path d="M48 22 C52 15, 58 17, 54 22 Z" fill="#6BBF59" />
    </svg>
  );
}

export function MiniatureKulhadIllustration({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 96 96" fill="none" aria-hidden="true" className={className}>
      {/* Steam wisps */}
      <path d="M40 24 C37 18, 43 13, 40 7" stroke="#F4CE65" strokeWidth="1.8" strokeLinecap="round" opacity="0.8" />
      <path d="M52 22 C49 16, 55 11, 52 5" stroke="#EF624B" strokeWidth="1.8" strokeLinecap="round" opacity="0.85" />
      {/* Earthen clay kulhad */}
      <path d="M29 36 H67 L59 80 H37 Z" fill="#C96A42" stroke="#201A19" strokeWidth="2" />
      <ellipse cx="48" cy="36" rx="19" ry="5" fill="#F5EBD6" stroke="#201A19" strokeWidth="2" />
      <ellipse cx="48" cy="36.5" rx="14" ry="3.2" fill="#B57B4C" />
      {/* Traditional folk stripe */}
      <path d="M33 53 Q48 57 63 53" stroke="#F4CE65" strokeWidth="2" fill="none" />
      <circle cx="48" cy="48" r="1.8" fill="#FFF9EE" />
    </svg>
  );
}

export function MiniatureJalebiIllustration({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 96 96" fill="none" aria-hidden="true" className={className}>
      <circle cx="48" cy="48" r="38" fill="#34231F" opacity="0.45" />
      {/* Brass plate rim */}
      <circle cx="48" cy="52" r="32" fill="#F4CE65" stroke="#201A19" strokeWidth="2" />
      <circle cx="48" cy="52" r="26" fill="#FFF9EE" stroke="#201A19" strokeWidth="1.2" opacity="0.9" />
      {/* Golden spiral jalebi */}
      <path
        d="M48 52 C48 48, 54 48, 54 53 C54 60, 40 60, 40 51 C40 41, 59 41, 59 53 C59 66, 35 66, 35 51 C35 37, 62 36, 63 49"
        stroke="#EF624B"
        strokeWidth="4.2"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M48 52 C48 48, 54 48, 54 53 C54 60, 40 60, 40 51 C40 41, 59 41, 59 53"
        stroke="#F4CE65"
        strokeWidth="1.5"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}

export function MiniatureHandiIllustration({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 96 96" fill="none" aria-hidden="true" className={className}>
      {/* Steam */}
      <path d="M44 22 C41 16, 47 11, 44 6" stroke="#F4CE65" strokeWidth="1.6" strokeLinecap="round" opacity="0.75" />
      <path d="M55 24 C52 18, 58 13, 55 8" stroke="#FFF9EE" strokeWidth="1.6" strokeLinecap="round" opacity="0.65" />
      {/* Copper handi body */}
      <path
        d="M28 42 C24 62, 32 78, 48 78 C64 78, 72 62, 68 42 Z"
        fill="#D97A54"
        stroke="#201A19"
        strokeWidth="2"
      />
      {/* Saffron rice mound */}
      <path d="M31 42 C36 30, 60 30, 65 42 Z" fill="#F4CE65" stroke="#201A19" strokeWidth="1.8" />
      <ellipse cx="48" cy="42" rx="20" ry="5" fill="#EF624B" stroke="#201A19" strokeWidth="2" />
      <circle cx="46" cy="34" r="2.2" fill="#EF624B" />
      <path d="M49 32 C53 27, 57 29, 53 33 Z" fill="#6BBF59" />
    </svg>
  );
}
