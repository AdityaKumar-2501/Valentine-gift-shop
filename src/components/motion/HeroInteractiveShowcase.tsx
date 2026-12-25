'use client';

import { useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from 'framer-motion';
import { ArrowUpRight, Heart } from 'lucide-react';
import { formatPrice } from '@/lib/format';
import { SILK_EASE } from '@/lib/motion';
import type { GiftItem } from '@/types/catalog';

interface HotspotSpec {
  id: string;
  giftId: string;
  fallbackIndex: number;
  label: string;
  xPercent: string;
  yPercent: string;
  cardAlign: 'left' | 'right';
  cardVertical: 'top' | 'bottom';
}

const HOTSPOTS: HotspotSpec[] = [
  {
    id: 'hs-box',
    giftId: 'gift-sweet-on-you-truffles',
    fallbackIndex: 1,
    label: 'The satin parcel',
    xPercent: '42%',
    yPercent: '46%',
    cardAlign: 'left',
    cardVertical: 'bottom',
  },
  {
    id: 'hs-roses',
    giftId: 'gift-blush-hour-bouquet',
    fallbackIndex: 0,
    label: 'Garden roses',
    xPercent: '78%',
    yPercent: '27%',
    cardAlign: 'right',
    cardVertical: 'bottom',
  },
  {
    id: 'hs-envelope',
    giftId: 'gift-parchment-memory-box',
    fallbackIndex: 2,
    label: 'Handwritten note',
    xPercent: '34%',
    yPercent: '76%',
    cardAlign: 'left',
    cardVertical: 'top',
  },
];

interface HeroInteractiveShowcaseProps {
  image: string;
  imageAlt: string;
  badgeText: string;
  gifts: GiftItem[];
  onOpenGift?: (gift: GiftItem) => void;
}

/**
 * Interactive Luxury Lookbook Hero Showcase:
 *  - Smooth spring-damped 3D perspective tilt responding to pointer position
 *  - Warm sunlit specular sheen gliding softly beneath the cursor
 *  - Shoppable pulsing hotspots anchored on key elements of the hero photograph
 *    that preview and open real catalog gifts directly on hover or tap
 */
export function HeroInteractiveShowcase({
  image,
  imageAlt,
  badgeText,
  gifts,
  onOpenGift,
}: HeroInteractiveShowcaseProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const [activeId, setActiveId] = useState<string | null>(null);

  // Smooth spring-driven tilt & light coordinates
  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rawImgX = useMotionValue(0);
  const rawImgY = useMotionValue(0);
  const sheenX = useMotionValue(50);
  const sheenY = useMotionValue(50);
  const sheenOpacity = useMotionValue(0);

  const rotateX = useSpring(rawRotateX, { stiffness: 180, damping: 24, mass: 0.6 });
  const rotateY = useSpring(rawRotateY, { stiffness: 180, damping: 24, mass: 0.6 });
  const imgX = useSpring(rawImgX, { stiffness: 160, damping: 24 });
  const imgY = useSpring(rawImgY, { stiffness: 160, damping: 24 });
  const smoothSheenOp = useSpring(sheenOpacity, { stiffness: 180, damping: 28 });

  const sheenBackground = useMotionTemplate`radial-gradient(360px circle at ${sheenX}% ${sheenY}%, rgba(255, 248, 244, 0.34), rgba(249, 214, 224, 0.1) 42%, transparent 72%)`;

  const handlePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') return;
    const rect = frameRef.current?.getBoundingClientRect();
    if (!rect) return;

    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    rawRotateY.set((px - 0.5) * 6.5);
    rawRotateX.set((0.5 - py) * 5.5);
    rawImgX.set((0.5 - px) * 14);
    rawImgY.set((0.5 - py) * 12);
    sheenX.set(px * 100);
    sheenY.set(py * 100);
    sheenOpacity.set(1);
  };

  const handlePointerLeave = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
    rawImgX.set(0);
    rawImgY.set(0);
    sheenOpacity.set(0);
    setActiveId(null);
  };

  const resolveGift = (spec: HotspotSpec): GiftItem | undefined => {
    return (
      gifts.find((gift) => gift.id === spec.giftId) ??
      gifts[spec.fallbackIndex]
    );
  };

  return (
    <div
      ref={frameRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onClick={(e) => {
        if (!(e.target as HTMLElement).closest('[data-hotspot]')) {
          setActiveId(null);
        }
      }}
      className="relative aspect-[4/3] w-full [perspective:1100px] sm:aspect-[16/10] lg:aspect-auto lg:min-h-full"
    >
      <motion.div
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className="relative h-full w-full overflow-hidden bg-[var(--surface-blush)]"
      >
        {/* Crisp studio photograph with subtle counter-parallax depth */}
        <motion.img
          src={image}
          alt={imageAlt}
          initial={{ scale: 1.12, opacity: 0.9 }}
          animate={{ scale: 1.07, opacity: 1 }}
          transition={{ duration: 1.15, ease: SILK_EASE }}
          style={{ x: imgX, y: imgY }}
          className="h-full w-full object-cover object-center will-change-transform select-none"
          draggable={false}
        />

        {/* Sunlit dynamic specular sheen following cursor */}
        <motion.div
          aria-hidden="true"
          style={{ background: sheenBackground, opacity: smoothSheenOp }}
          className="pointer-events-none absolute inset-0 z-10 mix-blend-soft-light"
        />

        {/* Soft bottom edge vignette so interactive tags stay crisp */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-24 bg-gradient-to-t from-[#2d1920]/18 to-transparent"
        />

        {/* Floating editorial badge */}
        <motion.div
          initial={{ opacity: 0, y: -12, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.72, delay: 0.48, ease: SILK_EASE }}
          className="pointer-events-none absolute top-3.5 left-3.5 z-20 sm:top-6 sm:left-6"
        >
          <span className="font-tag inline-flex items-center gap-1.5 rounded-full bg-white/92 px-3 py-1.5 text-[10.5px] font-semibold tracking-[0.11em] text-[var(--accent)] uppercase shadow-[0_10px_28px_rgba(45,25,32,0.12)] backdrop-blur-md sm:gap-2 sm:px-4 sm:py-2 sm:text-[11px] sm:tracking-[0.13em]">
            <Heart className="h-3.5 w-3.5 fill-none stroke-[1.9]" />
            <span>{badgeText}</span>
          </span>
        </motion.div>

        {/* Shoppable interactive lookbook hotspots */}
        {HOTSPOTS.map((spot) => {
          const gift = resolveGift(spot);
          if (!gift) return null;
          const isOpen = activeId === spot.id;

          return (
            <div
              key={spot.id}
              data-hotspot="true"
              style={{ left: spot.xPercent, top: spot.yPercent }}
              onMouseEnter={() => setActiveId(spot.id)}
              onMouseLeave={() => setActiveId((curr) => (curr === spot.id ? null : curr))}
              className="absolute z-20 -translate-x-1/2 -translate-y-1/2"
            >
              {/* Pulsing porcelain & burgundy hotspot ring */}
              <button
                type="button"
                aria-label={`Inspect ${gift.name}`}
                aria-expanded={isOpen}
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveId((curr) => (curr === spot.id ? null : spot.id));
                }}
                className="relative flex h-8 w-8 cursor-pointer items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:h-9 sm:w-9"
              >
                <span className="absolute inset-0 animate-ping rounded-full bg-white/65 [animation-duration:2.6s]" />
                <span
                  className={
                    isOpen
                      ? 'relative flex h-6 w-6 scale-110 items-center justify-center rounded-full border-2 border-white bg-[var(--accent)] shadow-[0_6px_18px_rgba(115,28,55,0.45)] transition-transform duration-200'
                      : 'relative flex h-5 w-5 items-center justify-center rounded-full border-2 border-white bg-[var(--accent)]/90 shadow-[0_6px_18px_rgba(45,25,32,0.3)] transition-transform duration-200 hover:scale-115 sm:h-6 sm:w-6'
                  }
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-white" />
                </span>
              </button>

              {/* Floating frosted product mini-card */}
              <AnimatePresence>
                {isOpen && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.92, y: spot.cardVertical === 'bottom' ? -6 : 6 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.94, y: spot.cardVertical === 'bottom' ? -4 : 4 }}
                    transition={{ duration: 0.24, ease: SILK_EASE }}
                    className={[
                      'absolute z-30 w-[210px] overflow-hidden rounded-[18px] border border-white/80 bg-white/94 p-2.5 shadow-[0_18px_46px_rgba(45,25,32,0.22)] backdrop-blur-md sm:w-[228px]',
                      spot.cardVertical === 'bottom' ? 'top-10' : 'bottom-10',
                      spot.cardAlign === 'right' ? 'right-0' : 'left-0',
                    ].join(' ')}
                  >
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveId(null);
                        onOpenGift?.(gift);
                      }}
                      className="group flex w-full cursor-pointer items-center gap-2.5 text-left"
                    >
                      <img
                        src={gift.image}
                        alt={gift.name}
                        className="h-12 w-12 shrink-0 rounded-[11px] object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="font-tag text-[9.5px] font-semibold tracking-[0.1em] text-[var(--accent)] uppercase">
                          {spot.label}
                        </p>
                        <p className="truncate text-[13px] font-bold text-[var(--ink)]">
                          {gift.name}
                        </p>
                        <p className="flex items-center justify-between text-[12px] font-semibold text-[var(--accent)] tabular-nums">
                          <span>{formatPrice(gift.price)}</span>
                          <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </p>
                      </div>
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}

        {/* Quiet bottom-right lookbook hint */}
        <span className="font-tag pointer-events-none absolute right-3.5 bottom-3.5 z-10 rounded-full bg-white/82 px-3 py-1 text-[10px] font-semibold tracking-[0.08em] text-[var(--accent)] uppercase backdrop-blur-md sm:right-5 sm:bottom-5">
          Hover or tap pins
        </span>
      </motion.div>
    </div>
  );
}
