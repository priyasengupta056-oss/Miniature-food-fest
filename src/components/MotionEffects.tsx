import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type MouseEvent,
  type ReactNode,
  type TouchEvent,
} from 'react';
import { Sparkles } from 'lucide-react';

/* 1. PORTAL ZOOM: Circular expanding transition when jumping to major zones */
interface PortalState {
  active: boolean;
  x: number;
  y: number;
  color: string;
  label: string;
  key: number;
}

interface PortalZoomContextValue {
  navigateWithPortal: (
    sectionId: string,
    opts?: { color?: string; label?: string; x?: number; y?: number },
  ) => void;
}

const PortalZoomContext = createContext<PortalZoomContextValue>({
  navigateWithPortal: (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  },
});

export function usePortalZoom() {
  return useContext(PortalZoomContext);
}

export function PortalZoomProvider({ children }: { children: ReactNode }) {
  const [portal, setPortal] = useState<PortalState>({
    active: false,
    x: 50,
    y: 50,
    color: '#C93635',
    label: '',
    key: 0,
  });
  const timerScrollRef = useRef<number | null>(null);
  const timerHideRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerScrollRef.current) window.clearTimeout(timerScrollRef.current);
      if (timerHideRef.current) window.clearTimeout(timerHideRef.current);
    };
  }, []);

  const navigateWithPortal = useCallback(
    (
      sectionId: string,
      opts?: { color?: string; label?: string; x?: number; y?: number },
    ) => {
      const targetEl = document.getElementById(sectionId);
      const reduced =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (reduced || !targetEl) {
        targetEl?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
        return;
      }

      if (timerScrollRef.current) window.clearTimeout(timerScrollRef.current);
      if (timerHideRef.current) window.clearTimeout(timerHideRef.current);

      const xPct = opts?.x ?? 50;
      const yPct = opts?.y ?? 50;

      setPortal((prev) => ({
        active: true,
        x: xPct,
        y: yPct,
        color: opts?.color ?? '#C93635',
        label: opts?.label ?? '',
        key: prev.key + 1,
      }));

      timerScrollRef.current = window.setTimeout(() => {
        targetEl.scrollIntoView({ behavior: 'auto', block: 'start' });
      }, 300);

      timerHideRef.current = window.setTimeout(() => {
        setPortal((prev) => ({ ...prev, active: false }));
      }, 720);
    },
    [],
  );

  return (
    <PortalZoomContext.Provider value={{ navigateWithPortal }}>
      {children}
      {portal.active && (
        <div
          key={portal.key}
          aria-hidden="true"
          style={
            {
              '--portal-x': `${portal.x}%`,
              '--portal-y': `${portal.y}%`,
              backgroundColor: portal.color,
            } as CSSProperties
          }
          className="animate-portal-expand pointer-events-none fixed inset-0 z-[100] flex items-center justify-center"
        >
          {portal.label ? (
            <span className="font-editorial text-2xl sm:text-4xl font-black tracking-tight text-[#F8EEDB] drop-shadow-sm px-4 text-center">
              {portal.label}
            </span>
          ) : null}
        </div>
      )}
    </PortalZoomContext.Provider>
  );
}

/* 2. PARTIAL TEXT: Masked word-by-word heading reveal */
interface PartialTextHeadingProps {
  text: string;
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
  accentWord?: string;
  accentClassName?: string;
  eager?: boolean;
}

export function PartialTextHeading({
  text,
  as = 'h2',
  className = '',
  accentWord,
  accentClassName = 'italic text-[#C93635]',
  eager = false,
}: PartialTextHeadingProps) {
  const ref = useRef<HTMLHeadingElement>(null);
  const [visible, setVisible] = useState(eager);

  useEffect(() => {
    if (eager) {
      setVisible(true);
      return;
    }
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
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.16, rootMargin: '0px 0px -30px 0px' },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [eager]);

  const words = text.split(' ');
  const Tag = as;

  return (
    <Tag ref={ref} className={className}>
      {words.map((word, index) => {
        const cleanWord = word.replace(/[.,!]/g, '');
        const isAccent =
          accentWord && accentWord.toLowerCase().split(' ').includes(cleanWord.toLowerCase());
        return (
          <span key={`${word}-${index}`} className="partial-word-wrap mr-[0.26em] last:mr-0">
            <span
              style={{ transitionDelay: `${index * 65}ms` }}
              className={`partial-word ${visible ? 'partial-word-visible' : ''} ${
                isAccent ? accentClassName : ''
              }`}
            >
              {word}
            </span>
          </span>
        );
      })}
    </Tag>
  );
}

/* 3. INK REVEAL: Organic patachitra / block-print clip-path reveal */
interface InkRevealFrameProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
}

export function InkRevealFrame({
  children,
  className = '',
  delayMs = 0,
}: InkRevealFrameProps) {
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
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -24px 0px' },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={delayMs ? { transitionDelay: `${delayMs}ms` } : undefined}
      className={`ink-reveal ${visible ? 'ink-reveal-visible' : ''} ${className}`}
    >
      {children}
    </div>
  );
}

/* 4. PHOTO TRAIL: Designated interactive strip spawning fading real food photos */
interface TrailPhotoItem {
  id: string;
  image: string;
  title: string;
  alt: string;
}

interface SpawnedTrailCard {
  uid: number;
  x: number;
  y: number;
  rot: number;
  item: TrailPhotoItem;
}

export function PhotoTrailZone({ items }: { items: TrailPhotoItem[] }) {
  const zoneRef = useRef<HTMLDivElement>(null);
  const lastSpawnRef = useRef<{ x: number; y: number; time: number }>({
    x: 0,
    y: 0,
    time: 0,
  });
  const indexRef = useRef(0);
  const uidRef = useRef(0);
  const [cards, setCards] = useState<SpawnedTrailCard[]>([]);

  const spawnAt = useCallback(
    (clientX: number, clientY: number, force = false) => {
      const zone = zoneRef.current;
      if (!zone || items.length === 0) return;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      const rect = zone.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      const now = Date.now();
      const dist = Math.hypot(x - lastSpawnRef.current.x, y - lastSpawnRef.current.y);

      if (!force && (now - lastSpawnRef.current.time < 110 || dist < 64)) return;

      lastSpawnRef.current = { x, y, time: now };
      const item = items[indexRef.current % items.length];
      indexRef.current += 1;
      uidRef.current += 1;
      const uid = uidRef.current;
      const rot = ((uid % 5) - 2) * 5;

      setCards((prev) => [...prev.slice(-5), { uid, x, y, rot, item }]);

      window.setTimeout(() => {
        setCards((prev) => prev.filter((c) => c.uid !== uid));
      }, 940);
    },
    [items],
  );

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    spawnAt(e.clientX, e.clientY, false);
  };

  const handleClick = (e: MouseEvent<HTMLDivElement>) => {
    spawnAt(e.clientX, e.clientY, true);
  };

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    const touch = e.touches[0];
    if (touch) spawnAt(touch.clientX, touch.clientY, true);
  };

  return (
    <div
      ref={zoneRef}
      onMouseMove={handleMouseMove}
      onClick={handleClick}
      onTouchStart={handleTouchStart}
      className="relative overflow-hidden rounded-2xl border-2 border-dashed border-[#BD6845]/45 bg-[#F8EEDB] min-h-[210px] sm:min-h-[250px] flex flex-col items-center justify-center text-center px-6 py-10 cursor-crosshair select-none"
    >
      {/* Subtle decorative corner frame */}
      <div className="pointer-events-none absolute inset-3 rounded-xl border border-[#2B1C16]/10" />

      <div className="relative z-10 max-w-xl pointer-events-none">
        <p className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#C93635]">
          <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Interactive Photo Trail</span>
        </p>
        <h3 className="mt-2 font-editorial text-2xl sm:text-3xl font-black text-[#2B1C16]">
          Sweep or Tap to Scatter the Feast
        </h3>
        <p className="mt-2 text-xs sm:text-sm text-[#4A3329] leading-relaxed">
          Move your cursor across this table (or tap on mobile) to watch real miniature tasting
          dishes appear and dissolve gently across the canvas.
        </p>
      </div>

      {/* Spawned real food photographs (max 6 concurrent) */}
      {cards.map((card) => (
        <div
          key={card.uid}
          style={
            {
              left: `${card.x}px`,
              top: `${card.y}px`,
              '--trail-rot': `${card.rot}deg`,
            } as CSSProperties
          }
          className="animate-trail-card pointer-events-none absolute z-20 w-24 sm:w-32 bg-[#F8EEDB] p-1.5 rounded-lg border border-[#2B1C16]/25 shadow-xl"
        >
          <div className="aspect-[4/3] overflow-hidden rounded-md bg-[#F5E8CC]">
            <img
              src={card.item.image}
              alt={card.item.alt}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
          <p className="mt-1 text-[9px] font-bold text-[#2B1C16] truncate px-0.5">
            {card.item.title}
          </p>
        </div>
      ))}
    </div>
  );
}

/* 5. SUNSET SCROLL: Smooth daylight ivory -> golden hour -> dusk amber scroll-driven band */
export function SunsetScrollBand({
  children,
  mode = 'day-to-gold',
  className = '',
}: {
  children: ReactNode;
  mode?: 'day-to-gold' | 'gold-to-dusk';
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setProgress(0.35);
      return;
    }

    let rafId = 0;
    const update = () => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const raw = (vh - rect.top) / (vh + rect.height * 0.65);
      const clamped = Math.max(0, Math.min(1, raw));
      setProgress(clamped);
    };

    const onScroll = () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const overlayOpacity =
    mode === 'day-to-gold'
      ? 0.14 + progress * 0.42
      : 0.22 + progress * 0.48;

  const gradientBg =
    mode === 'day-to-gold'
      ? 'linear-gradient(180deg, rgba(248, 238, 219, 0.85) 0%, rgba(244, 198, 92, 0.62) 48%, rgba(232, 134, 58, 0.42) 100%)'
      : 'linear-gradient(180deg, rgba(238, 162, 68, 0.48) 0%, rgba(196, 86, 56, 0.34) 52%, rgba(72, 30, 42, 0.24) 100%)';

  return (
    <div ref={ref} className={`relative bg-[#F5E8CC] ${className}`}>
      <div
        aria-hidden="true"
        style={{ background: gradientBg, opacity: overlayOpacity }}
        className="pointer-events-none absolute inset-0 transition-opacity duration-200"
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
}

/* 6. GLOBAL SUNSET SCROLL ATMOSPHERE: Cinematic full-page golden-hour -> sunset -> dusk light wash */
export function GlobalSunsetScrollLayer() {
  const [ratio, setRatio] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let rafId = 0;
    const update = () => {
      const scrollTop = window.scrollY || 0;
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      );
      setRatio(Math.max(0, Math.min(1, scrollTop / maxScroll)));
    };

    const onScroll = () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  // 0% opacity at the very top so the original hero image stays 100% untouched
  const goldAlpha = Math.max(0, Math.min(1, ratio * 2.6)) * (1 - Math.max(0, (ratio - 0.52) / 0.48) * 0.7);
  const sunsetAlpha = Math.max(0, Math.min(1, (ratio - 0.28) / 0.36)) * (1 - Math.max(0, (ratio - 0.85) / 0.15) * 0.3);
  const duskAlpha = Math.max(0, Math.min(1, (ratio - 0.62) / 0.38));

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[32] overflow-hidden">
      {/* Golden-hour warm amber wash */}
      <div
        style={{
          opacity: goldAlpha * 0.22,
          background:
            'radial-gradient(120% 70% at 50% 0%, rgba(255, 206, 84, 0.75) 0%, rgba(233, 152, 52, 0.25) 55%, transparent 100%)',
        }}
        className="absolute inset-0 mix-blend-multiply"
      />
      {/* Deep apricot / terracotta sunset wash */}
      <div
        style={{
          opacity: sunsetAlpha * 0.26,
          background:
            'linear-gradient(180deg, rgba(218, 92, 52, 0.42) 0%, rgba(238, 146, 62, 0.36) 46%, rgba(162, 58, 56, 0.38) 100%)',
        }}
        className="absolute inset-0 mix-blend-multiply"
      />
      {/* Twilight dusk edge glow nearing the bottom footer */}
      <div
        style={{
          opacity: duskAlpha * 0.22,
          background:
            'radial-gradient(110% 85% at 50% 100%, rgba(84, 28, 46, 0.68) 0%, rgba(182, 74, 52, 0.22) 56%, transparent 100%)',
        }}
        className="absolute inset-0 mix-blend-multiply"
      />
    </div>
  );
}
