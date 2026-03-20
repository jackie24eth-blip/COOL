import React, { useEffect, useRef, useState, useCallback } from 'react';
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
} from 'framer-motion';
import useIndexStore from '../stores/index.store';
import { ARCHIVE_PROJECTS } from '../stores/archive.store';

// ─── Hero photo stack ─────────────────────────────────────────────────────────

const HERO_STACK_PHOTOS = [
  {
    id: 'hs1',
    src: 'https://images.unsplash.com/photo-1764698192198-4cfb7188c6d5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600',
    rotation: -7,
    zIndex: 1,
    showArrow: false,
  },
  {
    id: 'hs2',
    src: 'https://images.unsplash.com/photo-1636033941622-fbe55c59814e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=700',
    rotation: 4,
    zIndex: 2,
    showArrow: false,
  },
  {
    id: 'hs3',
    src: 'https://images.unsplash.com/photo-1752447844280-d5d77c2d0eda?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600',
    rotation: -2,
    zIndex: 3,
    showArrow: false,
  },
  {
    id: 'hs4',
    src: 'https://images.unsplash.com/photo-1654097115079-5747760e96e0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600',
    rotation: 6,
    zIndex: 4,
    showArrow: true,
  },
];

// ─── helpers ──────────────────────────────────────────────────────────────────

function useJFitText() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [fontSize, setFontSize] = useState(300);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const fit = () => {
      const containerWidth = container.offsetWidth;
      if (containerWidth === 0) return;

      let lo = 100;
      let hi = 1200;
      let best = lo;

      for (let i = 0; i < 30; i++) {
        const mid = (lo + hi) / 2;
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        if (!ctx) break;
        ctx.font = `900 ${mid}px 'Bebas Neue', 'Anton', Impact, sans-serif`;
        const w = ctx.measureText('J.').width;
        if (w < containerWidth) {
          best = mid;
          lo = mid;
        } else {
          hi = mid;
        }
      }

      setFontSize(Math.floor(best * 0.98));
    };

    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(container);
    return () => ro.disconnect();
  }, []);

  return { containerRef, fontSize };
}

// ─── Fan offsets ──────────────────────────────────────────────────────────────

const FAN_OFFSETS = [
  { dx: -12, dy: 4,   dr: -4, scale: 1.0  },
  { dx:  12, dy: 4,   dr:  4, scale: 1.0  },
  { dx:   0, dy: 4,   dr:  4, scale: 1.0  },
  { dx:   0, dy: -16, dr:  2, scale: 1.04 },
];

// ─── Smooth scroll helper ─────────────────────────────────────────────────────

function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
}

// ─── Nav items ────────────────────────────────────────────────────────────────

type NavItem =
  | { label: string; kind: 'archive' }
  | { label: string; kind: 'page'; page: string }
  | { label: string; kind: 'scroll'; scrollTo: string };

const NAV_ITEMS: NavItem[] = [
  { label: 'ARCHIVE',    kind: 'archive'                        },
  { label: 'ABOUT',      kind: 'page',   page: 'about'          },
  { label: 'FOOTPRINTS', kind: 'scroll', scrollTo: 'footprints' },
  { label: 'SERVICES',   kind: 'scroll', scrollTo: 'services'   },
  { label: 'CONTACT',    kind: 'scroll', scrollTo: 'footer'     },
];

// ─── Top Nav ──────────────────────────────────────────────────────────────────

function TopNav({
  isArchiveOpen,
  onToggleArchive,
}: {
  isArchiveOpen: boolean;
  onToggleArchive: () => void;
}) {
  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '24px 48px',
        background: 'transparent',
        pointerEvents: 'none',
      }}
    >
      {/* Nav links */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '32px', marginLeft: 'auto' }}>
        {NAV_ITEMS.map((item) => {
          const isArchiveItem = item.kind === 'archive';
          const isActive = isArchiveItem && isArchiveOpen;

          return (
            <button
              key={item.label}
              onClick={() => {
                if (item.kind === 'archive') {
                  onToggleArchive();
                } else if (item.kind === 'page') {
                  window.App.transitionTo(item.page);
                } else {
                  scrollToId(item.scrollTo);
                }
              }}
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '11px',
                fontWeight: isActive ? 600 : 400,
                letterSpacing: '0.1em',
                color: isActive ? '#0A0A0A' : 'rgba(10,10,10,0.55)',
                background: 'transparent',
                border: 'none',
                cursor: 'pointer',
                padding: 0,
                lineHeight: 1,
                pointerEvents: 'auto',
                transition: 'color 0.15s',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.color = '#0A0A0A';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.color = isActive ? '#0A0A0A' : 'rgba(10,10,10,0.55)';
              }}
            >
              {item.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ─── Archive Drawer ───────────────────────────────────────────────────────────

function ArchiveDrawer({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  // Lock body scroll when drawer is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Left overlay — covers the 35% left portion, dims the page behind, starts below nav/hero text */}
          <motion.div
            key="archive-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            onClick={onClose}
            style={{
              position: 'fixed',
              top: '120px',
              left: 0,
              width: '35vw',
              height: 'calc(100vh - 120px)',
              background: 'rgba(0, 0, 0, 0.45)',
              zIndex: 1050,
            }}
          />

          {/* Drawer — right 65vw, flush to right edge, starts below hero text */}
          <motion.div
            key="archive-drawer"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 280, damping: 28 }}
            style={{
              position: 'fixed',
              top: '120px',
              right: 0,
              height: 'calc(100vh - 120px)',
              width: 'min(65vw, 760px)',
              background: '#FFFFFF',
              zIndex: 1100,
              display: 'flex',
              flexDirection: 'column',
              overflow: 'hidden',
              borderRadius: 0,
            }}
          >
            {/* Drawer header */}
            <div
              style={{
                padding: '32px 36px 16px',
                flexShrink: 0,
                position: 'relative',
              }}
            >
              {/* Close button — top-right */}
              <button
                onClick={onClose}
                style={{
                  position: 'absolute',
                  top: '28px',
                  right: '28px',
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '20px',
                  fontWeight: 300,
                  color: '#0A0A0A',
                  background: 'transparent',
                  border: 'none',
                  cursor: 'pointer',
                  width: '28px',
                  height: '28px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  lineHeight: 1,
                  opacity: 0.7,
                  transition: 'opacity 0.15s',
                  padding: 0,
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.opacity = '1';
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.opacity = '0.7';
                }}
              >
                ×
              </button>

              {/* ARCHIVE title — large Bebas Neue, uppercase, flush left */}
              <div
                style={{
                  fontFamily: "'Bebas Neue', 'Anton', Impact, sans-serif",
                  fontSize: '72px',
                  fontWeight: 900,
                  letterSpacing: '0.01em',
                  lineHeight: 0.9,
                  color: '#0A0A0A',
                  textTransform: 'uppercase',
                }}
              >
                ARCHIVE
              </div>

              {/* Subtitle */}
              <p
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '12px',
                  fontWeight: 400,
                  color: 'rgba(10,10,10,0.4)',
                  letterSpacing: '0.03em',
                  marginTop: '10px',
                }}
              >
                scroll / browse
              </p>
            </div>

            {/* Scrollable project list */}
            <div
              style={{
                flex: 1,
                overflowY: 'auto',
                padding: '16px 36px 48px',
                display: 'flex',
                flexDirection: 'column',
                gap: '16px',
              }}
            >
              {ARCHIVE_PROJECTS.map((project) => (
                <button
                  key={project.id}
                  onClick={() => {
                    onClose();
                    window.App.transitionTo('archivedetail', { slug: project.slug });
                  }}
                  style={{
                    display: 'block',
                    width: '100%',
                    background: 'transparent',
                    border: 'none',
                    padding: 0,
                    cursor: 'pointer',
                    textAlign: 'left',
                  }}
                >
                  <motion.div
                    whileHover={{ opacity: 0.88 }}
                    transition={{ duration: 0.15 }}
                  >
                    {/* Image — 16:9, full width */}
                    <div
                      style={{
                        width: '100%',
                        aspectRatio: '16/9',
                        overflow: 'hidden',
                        borderRadius: '2px',
                        marginBottom: '10px',
                      }}
                    >
                      <img
                        src={project.image}
                        alt={project.title}
                        draggable={false}
                        style={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover',
                          display: 'block',
                          transition: 'transform 0.3s ease',
                        }}
                        onMouseEnter={(e) => {
                          (e.currentTarget as HTMLElement).style.transform = 'scale(1.02)';
                        }}
                        onMouseLeave={(e) => {
                          (e.currentTarget as HTMLElement).style.transform = 'scale(1)';
                        }}
                      />
                    </div>

                    {/* Meta */}
                    <div>
                      <p
                        style={{
                          fontFamily: 'Inter, sans-serif',
                          fontSize: '15px',
                          fontWeight: 700,
                          color: '#0A0A0A',
                          letterSpacing: '-0.01em',
                          marginBottom: '4px',
                          lineHeight: 1.3,
                        }}
                      >
                        {project.title}
                      </p>
                      <p
                        style={{
                          fontFamily: 'Inter, sans-serif',
                          fontSize: '12px',
                          fontWeight: 400,
                          color: 'rgba(10,10,10,0.45)',
                          letterSpacing: '0.03em',
                        }}
                      >
                        {project.category} · {project.year}
                      </p>
                    </div>
                  </motion.div>
                </button>
              ))}

              {/* View full archive link */}
              <div style={{ marginTop: '8px', paddingTop: '16px', borderTop: '1px solid rgba(10,10,10,0.08)' }}>
                <button
                  onClick={() => {
                    onClose();
                    window.App.transitionTo('archive');
                  }}
                  style={{
                    fontFamily: 'Inter, sans-serif',
                    fontSize: '11px',
                    fontWeight: 500,
                    letterSpacing: '0.12em',
                    color: '#0A0A0A',
                    background: 'transparent',
                    border: '1px solid rgba(10,10,10,0.2)',
                    padding: '13px 24px',
                    cursor: 'pointer',
                    borderRadius: '2px',
                    transition: 'border-color 0.15s',
                    width: '100%',
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = 'rgba(10,10,10,0.6)';
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = 'rgba(10,10,10,0.2)';
                  }}
                >
                  VIEW FULL SCATTER ARCHIVE
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

// ─── Premium Card Stack ────────────────────────────────────────────────────────

function PremiumCardStack({ onOpenArchive }: { onOpenArchive: () => void }) {
  const heroRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [isButtonHovered, setIsButtonHovered] = useState(false);
  const [isButtonPressed, setIsButtonPressed] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [topCardTilt, setTopCardTilt] = useState({ rotateX: 0, rotateY: 0 });

  const rawMouseX = useMotionValue(0);
  const rawMouseY = useMotionValue(0);
  const springConfig = { stiffness: 80, damping: 20 };
  const stackX = useSpring(rawMouseX, springConfig);
  const stackY = useSpring(rawMouseY, springConfig);

  const buttonOpacity = Math.max(0, 1 - scrollY * 0.003);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 20);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const rect = heroRef.current?.getBoundingClientRect();
    if (!rect) return;
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    rawMouseX.set((e.clientX - centerX) * 0.04);
    rawMouseY.set((e.clientY - centerY) * 0.03);
  }, [rawMouseX, rawMouseY]);

  const handleMouseLeave = useCallback(() => {
    rawMouseX.set(0);
    rawMouseY.set(0);
  }, [rawMouseX, rawMouseY]);

  const handleTopCardMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = e.clientX - rect.left;
    const relY = e.clientY - rect.top;
    const halfW = rect.width / 2;
    const halfH = rect.height / 2;
    setTopCardTilt({
      rotateY: relX < halfW ? 5 : -5,
      rotateX: relY < halfH ? 3 : -3,
    });
  }, []);

  const handleTopCardMouseLeave = useCallback(() => {
    setTopCardTilt({ rotateX: 0, rotateY: 0 });
  }, []);

  const scrollFanExtra = scrollY * 0.02;

  return (
    <div
      style={{
        position: 'absolute',
        top: '50%',
        right: '10%',
        width: '340px',
        height: '460px',
        zIndex: 15,
        transform: 'translateY(-54%)',
      }}
    >
      <motion.div
        ref={heroRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ width: '100%', height: '100%', x: stackX, y: stackY }}
      >
        <div
          style={{ position: 'relative', width: '100%', height: '100%' }}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {HERO_STACK_PHOTOS.map((photo, i) => {
            const isTopCard = i === HERO_STACK_PHOTOS.length - 1;
            const fan = FAN_OFFSETS[i] ?? FAN_OFFSETS[0];

            const scrollRot = photo.rotation > 0
              ? photo.rotation + scrollFanExtra
              : photo.rotation - scrollFanExtra;

            const restRotation = scrollY > 0 ? scrollRot : photo.rotation;
            const hoverRotation = isHovered ? restRotation + fan.dr : restRotation;
            const hoverX = isHovered ? fan.dx : 0;
            const hoverY = isHovered ? fan.dy : 0;
            const hoverScale = isHovered ? fan.scale : 1;
            const bottomCardScale = i === 0 && isHovered ? 0.96 : hoverScale;
            const mountDelay = i * 0.08;

            return (
              <motion.div
                key={photo.id}
                initial={{ opacity: 0, y: 120, scale: 0.85, rotate: photo.rotation }}
                animate={mounted ? {
                  opacity: 1,
                  y: hoverY,
                  x: hoverX,
                  scale: i === 0 ? bottomCardScale : hoverScale,
                  rotate: hoverRotation,
                } : {
                  opacity: 0,
                  y: 120,
                  scale: 0.85,
                  rotate: photo.rotation,
                }}
                transition={mounted ? {
                  type: 'spring',
                  stiffness: 200,
                  damping: 22,
                  delay: mountDelay,
                  ...(isHovered && {
                    type: 'spring',
                    stiffness: 300,
                    damping: 20,
                    delay: 0,
                  }),
                } : { duration: 0 }}
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                  height: '100%',
                  zIndex: photo.zIndex,
                  borderRadius: '2px',
                  overflow: 'hidden',
                  boxShadow: 'var(--shadow-xl)',
                  willChange: 'transform',
                  ...(isTopCard && { perspective: '800px' }),
                }}
                onMouseMove={isTopCard ? handleTopCardMouseMove : undefined}
                onMouseLeave={isTopCard ? handleTopCardMouseLeave : undefined}
              >
                <motion.div
                  animate={{
                    rotateX: isTopCard ? topCardTilt.rotateX : 0,
                    rotateY: isTopCard ? topCardTilt.rotateY : 0,
                  }}
                  transition={{ duration: 0.1, ease: 'easeOut' }}
                  style={{ width: '100%', height: '100%' }}
                >
                  <img
                    src={photo.src}
                    alt=""
                    draggable={false}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                  />

                  {photo.showArrow && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={mounted ? { opacity: buttonOpacity } : { opacity: 0 }}
                      transition={{ delay: 0.4, duration: 0.4 }}
                      style={{
                        position: 'absolute',
                        top: '50%',
                        left: '50%',
                        transform: 'translate(-50%, -50%)',
                        zIndex: 5,
                      }}
                    >
                      <div
                        style={{
                          animation: (isHovered && !isButtonHovered) ? 'btn-spin 8s linear infinite' : 'none',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <motion.div
                          onMouseEnter={() => setIsButtonHovered(true)}
                          onMouseLeave={() => setIsButtonHovered(false)}
                          onMouseDown={() => setIsButtonPressed(true)}
                          onMouseUp={() => {
                            setIsButtonPressed(false);
                            onOpenArchive();
                          }}
                          animate={
                            isButtonPressed
                              ? { scale: 0.92 }
                              : isButtonHovered
                              ? { scale: 1.12 }
                              : { scale: 1.0 }
                          }
                          transition={
                            isButtonPressed
                              ? { type: 'spring', stiffness: 500, damping: 25 }
                              : { type: 'spring', stiffness: 300, damping: 20 }
                          }
                          style={{
                            width: '72px',
                            height: '72px',
                            borderRadius: '50%',
                            background: '#0A0A0A',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: 'pointer',
                            willChange: 'transform',
                          }}
                        >
                          <motion.span
                            animate={{ x: isButtonHovered ? 4 : 0 }}
                            transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                            style={{
                              fontFamily: 'Inter, sans-serif',
                              fontSize: '22px',
                              color: '#FFFFFF',
                              lineHeight: 1,
                              display: 'block',
                              willChange: 'transform',
                            }}
                          >
                            →
                          </motion.span>
                        </motion.div>
                      </div>
                    </motion.div>
                  )}
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}

// ─── Marquee ticker ───────────────────────────────────────────────────────────

const TICKER_ITEMS = [
  'ARCHIVE', 'FOOTPRINTS', 'SERVICES', 'ABOUT', 'CONTACT',
  'ARCHIVE', 'FOOTPRINTS', 'SERVICES', 'ABOUT', 'CONTACT',
  'ARCHIVE', 'FOOTPRINTS', 'SERVICES', 'ABOUT', 'CONTACT',
];

function MarqueeTicker() {
  return (
    <div
      style={{
        width: '100%',
        background: '#0A0A0A',
        overflow: 'hidden',
        borderTop: '1px solid rgba(255,255,255,0.06)',
        padding: '16px 0',
      }}
    >
      <div
        style={{
          display: 'flex',
          gap: '40px',
          animation: 'marquee 28s linear infinite',
          whiteSpace: 'nowrap',
        }}
      >
        {TICKER_ITEMS.map((item, i) => (
          <span
            key={i}
            style={{
              fontFamily: "'Bebas Neue', 'Anton', Impact, sans-serif",
              fontSize: '14px',
              fontWeight: 900,
              letterSpacing: '0.18em',
              color: i % 2 === 0 ? '#FFFFFF' : 'rgba(255,255,255,0.25)',
              flexShrink: 0,
            }}
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

// ─── Hero Section ─────────────────────────────────────────────────────────────

function HeroSection({ onOpenArchive }: { onOpenArchive: () => void }) {
  const { containerRef, fontSize } = useJFitText();

  return (
    <section
      id="hero-top"
      style={{
        position: 'relative',
        width: '100%',
        minHeight: '100vh',
        background: '#FFFFFF',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* ── Card stack ── */}
      <PremiumCardStack onOpenArchive={onOpenArchive} />

      {/* ── Bio text ── */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.2, ease: 'easeOut' }}
        style={{
          position: 'absolute',
          top: '886px',
          left: '976px',
          fontFamily: 'Inter, sans-serif',
          fontSize: '13px',
          fontWeight: 400,
          lineHeight: 1.65,
          color: '#111111',
          maxWidth: '280px',
          letterSpacing: '0.005em',
          zIndex: 20,
        }}
      >
        A personal space for visual work, travel, and ideas across AI, crypto, and brand.
      </motion.p>

      <div style={{ flex: 1 }} />

      {/* ── "J." mega text ── */}
      <div
        ref={containerRef}
        style={{
          position: 'relative',
          width: '100%',
          padding: '0 48px',
          zIndex: 10,
          lineHeight: 0.85,
          marginBottom: '-0.08em',
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          style={{
            fontFamily: "'Bebas Neue', 'Anton', Impact, sans-serif",
            fontSize: `${fontSize}px`,
            fontWeight: 900,
            lineHeight: 0.88,
            letterSpacing: '-0.02em',
            color: '#0A0A0A',
            whiteSpace: 'nowrap',
            display: 'block',
            width: '100%',
            userSelect: 'none',
          }}
        >
          J.
        </motion.div>

        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          style={{
            position: 'absolute',
            bottom: '8px',
            right: '48px',
            fontFamily: 'Inter, sans-serif',
            fontSize: '12px',
            color: 'rgba(10,10,10,0.45)',
            letterSpacing: '0.01em',
            zIndex: 2,
          }}
        >
          &copy; 2026
        </motion.span>
      </div>
    </section>
  );
}

// ─── Footprints Section ───────────────────────────────────────────────────────

interface CityCardProps {
  city: {
    id: string;
    name: string;
    image: string;
    tags: string[];
  };
}

function CityCard({ city }: CityCardProps) {
  const [hovered, setHovered] = useState(false);
  return (
    <motion.div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => window.App.transitionTo('footprintcity', { cityId: city.id })}
      style={{
        position: 'relative',
        width: '220px',
        height: '280px',
        borderRadius: '4px',
        overflow: 'hidden',
        cursor: 'pointer',
        flexShrink: 0,
        boxShadow: 'var(--shadow-lg)',
      }}
      animate={{ y: hovered ? -6 : 0 }}
      transition={{ type: 'spring', stiffness: 300, damping: 22 }}
    >
      <img
        src={city.image}
        alt={city.name}
        style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
        draggable={false}
      />
      {/* Gradient overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(to top, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.1) 50%, transparent 100%)',
        }}
      />
      {/* City name */}
      <div
        style={{
          position: 'absolute',
          bottom: '16px',
          left: '16px',
          right: '16px',
        }}
      >
        <p
          style={{
            fontFamily: "'Bebas Neue', 'Anton', Impact, sans-serif",
            fontSize: '22px',
            letterSpacing: '0.06em',
            color: '#FFFFFF',
            marginBottom: '6px',
          }}
        >
          {city.name}
        </p>
        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
          {city.tags.slice(0, 2).map((tag) => (
            <span
              key={tag}
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '10px',
                letterSpacing: '0.08em',
                color: 'rgba(255,255,255,0.7)',
                background: 'rgba(255,255,255,0.12)',
                padding: '2px 6px',
                borderRadius: '2px',
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

function FootprintsSection({ cities }: { cities: CityCardProps['city'][] }) {
  return (
    <section
      id="footprints"
      style={{
        width: '100%',
        background: '#0A0A0A',
        padding: '100px 0 80px',
      }}
    >
      {/* Header */}
      <div style={{ padding: '0 48px', marginBottom: '56px' }}>
        <p
          style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: '11px',
            fontWeight: 500,
            letterSpacing: '0.2em',
            color: 'rgba(255,255,255,0.35)',
            marginBottom: '16px',
          }}
        >
          FOOTPRINTS
        </p>
        <h2
          style={{
            fontFamily: "'Bebas Neue', 'Anton', Impact, sans-serif",
            fontSize: 'clamp(48px, 6vw, 96px)',
            fontWeight: 900,
            letterSpacing: '-0.01em',
            color: '#FFFFFF',
            lineHeight: 0.9,
            marginBottom: '24px',
          }}
        >
          PLACES<br />LIVED & LOVED
        </h2>
        <p
          style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: '14px',
            color: 'rgba(255,255,255,0.45)',
            maxWidth: '400px',
            lineHeight: 1.65,
          }}
        >
          A record of cities explored, meals remembered, and moments collected across continents.
        </p>
      </div>

      {/* Horizontal scroll city cards */}
      <div
        style={{
          display: 'flex',
          gap: '20px',
          padding: '8px 48px 24px',
          overflowX: 'auto',
          scrollbarWidth: 'none',
          msOverflowStyle: 'none',
        }}
      >
        {cities.map((city) => (
          <CityCard key={city.id} city={city} />
        ))}
      </div>

      {/* View all link */}
      <div style={{ padding: '32px 48px 0' }}>
        <button
          onClick={() => window.App.transitionTo('footprintcity', { cityId: 'tokyo' })}
          style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: '12px',
            fontWeight: 500,
            letterSpacing: '0.12em',
            color: '#FFFFFF',
            background: 'transparent',
            border: '1px solid rgba(255,255,255,0.2)',
            padding: '12px 28px',
            cursor: 'pointer',
            borderRadius: '2px',
            transition: 'border-color 0.15s, opacity 0.15s',
          }}
          onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.6)'; }}
          onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.2)'; }}
        >
          EXPLORE ALL CITIES
        </button>
      </div>
    </section>
  );
}

// ─── Design / Archive Section ─────────────────────────────────────────────────

interface DesignWork {
  id: string;
  label: string;
  title: string;
  description: string;
  image: string;
}


function DesignArchiveSection({
  works,
  onOpenArchive,
}: {
  works: DesignWork[];
  onOpenArchive: () => void;
}) {
  const activeIdx = useIndexStore((s) => s.activeWorkIndex);
  const setActiveIdx = useIndexStore((s) => s.setActiveWorkIndex);
  const activeWork = works[activeIdx] ?? works[0];

  if (!activeWork) return null;

  return (
    <section
      id="design"
      style={{
        width: '100%',
        background: '#FAF8F5',
        padding: '100px 48px',
      }}
    >
      {/* Header */}
      <div style={{ marginBottom: '64px', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
        <div>
          <p
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '11px',
              fontWeight: 500,
              letterSpacing: '0.2em',
              color: 'rgba(10,10,10,0.35)',
              marginBottom: '16px',
            }}
          >
            SELECTED WORKS
          </p>
          <h2
            style={{
              fontFamily: "'Bebas Neue', 'Anton', Impact, sans-serif",
              fontSize: 'clamp(48px, 6vw, 96px)',
              fontWeight: 900,
              letterSpacing: '-0.01em',
              color: '#0A0A0A',
              lineHeight: 0.9,
            }}
          >
            ARCHIVE
          </h2>
        </div>
        <button
          onClick={onOpenArchive}
          style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: '12px',
            fontWeight: 500,
            letterSpacing: '0.12em',
            color: '#0A0A0A',
            background: 'transparent',
            border: '1px solid rgba(10,10,10,0.2)',
            padding: '12px 28px',
            cursor: 'pointer',
            borderRadius: '2px',
            transition: 'border-color 0.15s',
            marginBottom: '8px',
          }}
          onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(10,10,10,0.6)'; }}
          onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(10,10,10,0.2)'; }}
        >
          VIEW FULL ARCHIVE
        </button>
      </div>

      {/* Work list + preview */}
      <div style={{ display: 'flex', gap: '64px', alignItems: 'flex-start' }}>
        {/* Left: numbered list */}
        <div style={{ flex: '0 0 360px' }}>
          {works.map((work, idx) => (
            <div
              key={work.id}
              onClick={() => setActiveIdx(idx)}
              style={{
                borderTop: '1px solid rgba(10,10,10,0.1)',
                padding: '24px 0',
                cursor: 'pointer',
                transition: 'opacity 0.15s',
                opacity: activeIdx === idx ? 1 : 0.45,
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.opacity = '1'; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.opacity = activeIdx === idx ? '1' : '0.45'; }}
            >
              <p
                style={{
                  fontFamily: "'Bebas Neue', 'Anton', Impact, sans-serif",
                  fontSize: '13px',
                  letterSpacing: '0.1em',
                  color: 'rgba(10,10,10,0.4)',
                  marginBottom: '8px',
                }}
              >
                {work.label}
              </p>
              <p
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '18px',
                  fontWeight: 500,
                  color: '#0A0A0A',
                  lineHeight: 1.3,
                  marginBottom: activeIdx === idx ? '12px' : '0',
                }}
              >
                {work.title}
              </p>
              {activeIdx === idx && (
                <motion.p
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25 }}
                  style={{
                    fontFamily: 'Inter, sans-serif',
                    fontSize: '13px',
                    color: 'rgba(10,10,10,0.5)',
                    lineHeight: 1.6,
                    maxWidth: '320px',
                  }}
                >
                  {work.description}
                </motion.p>
              )}
            </div>
          ))}
          <div style={{ borderTop: '1px solid rgba(10,10,10,0.1)' }} />
        </div>

        {/* Right: image preview */}
        <div style={{ flex: 1, minHeight: '480px', position: 'relative' }}>
          <motion.div
            key={activeWork.id}
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            style={{
              width: '100%',
              height: '480px',
              borderRadius: '4px',
              overflow: 'hidden',
              boxShadow: 'var(--shadow-xl)',
            }}
          >
            <img
              src={activeWork.image}
              alt={activeWork.title}
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              draggable={false}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ─── Services Section ─────────────────────────────────────────────────────────

interface Service {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  cta: string;
}

function ServicesSection({ services }: { services: Service[] }) {
  return (
    <section
      id="services"
      style={{
        width: '100%',
        background: '#FFFFFF',
        padding: '100px 48px',
      }}
    >
      {/* Header */}
      <div style={{ marginBottom: '64px', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
        <div>
          <p
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '11px',
              fontWeight: 500,
              letterSpacing: '0.2em',
              color: 'rgba(10,10,10,0.35)',
              marginBottom: '16px',
            }}
          >
            WHAT I DO
          </p>
          <h2
            style={{
              fontFamily: "'Bebas Neue', 'Anton', Impact, sans-serif",
              fontSize: 'clamp(48px, 6vw, 96px)',
              fontWeight: 900,
              letterSpacing: '-0.01em',
              color: '#0A0A0A',
              lineHeight: 0.9,
            }}
          >
            SERVICES
          </h2>
        </div>
        <button
          onClick={() => window.App.transitionTo('contact')}
          style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: '12px',
            fontWeight: 500,
            letterSpacing: '0.12em',
            color: '#FFFFFF',
            background: '#0A0A0A',
            border: 'none',
            padding: '14px 32px',
            cursor: 'pointer',
            borderRadius: '2px',
            transition: 'opacity 0.15s',
            marginBottom: '8px',
          }}
          onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.opacity = '0.75'; }}
          onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.opacity = '1'; }}
        >
          GET IN TOUCH
        </button>
      </div>

      {/* Service cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2px' }}>
        {services.map((service, idx) => (
          <motion.div
            key={service.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
            style={{
              background: '#FAF8F5',
              padding: '40px 36px',
              borderRadius: '2px',
              boxShadow: 'var(--shadow-sm)',
            }}
          >
            <p
              style={{
                fontFamily: "'Bebas Neue', 'Anton', Impact, sans-serif",
                fontSize: '40px',
                fontWeight: 900,
                letterSpacing: '0.02em',
                color: '#0A0A0A',
                lineHeight: 1,
                marginBottom: '8px',
              }}
            >
              {service.title}
            </p>
            <p
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '12px',
                fontWeight: 500,
                letterSpacing: '0.1em',
                color: 'rgba(10,10,10,0.4)',
                marginBottom: '20px',
              }}
            >
              {service.subtitle}
            </p>
            <p
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '14px',
                color: 'rgba(10,10,10,0.6)',
                lineHeight: 1.65,
                marginBottom: '32px',
              }}
            >
              {service.description}
            </p>
            <button
              onClick={() => window.App.transitionTo('contact')}
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '11px',
                fontWeight: 600,
                letterSpacing: '0.12em',
                color: '#0A0A0A',
                background: 'transparent',
                border: '1px solid rgba(10,10,10,0.25)',
                padding: '10px 20px',
                cursor: 'pointer',
                borderRadius: '2px',
                transition: 'border-color 0.15s',
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(10,10,10,0.7)'; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(10,10,10,0.25)'; }}
            >
              {service.cta.toUpperCase()}
            </button>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────

function Footer({ onOpenArchive }: { onOpenArchive: () => void }) {
  return (
    <footer
      id="footer"
      style={{
        width: '100%',
        background: '#0A0A0A',
        padding: '80px 48px 48px',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'space-between',
          marginBottom: '64px',
        }}
      >
        {/* Left: big name + tagline */}
        <div>
          <p
            style={{
              fontFamily: "'Bebas Neue', 'Anton', Impact, sans-serif",
              fontSize: 'clamp(64px, 8vw, 120px)',
              fontWeight: 900,
              letterSpacing: '-0.02em',
              color: '#FFFFFF',
              lineHeight: 0.88,
              marginBottom: '20px',
            }}
          >
            J.
          </p>
          <p
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '14px',
              color: 'rgba(255,255,255,0.45)',
              letterSpacing: '0.01em',
            }}
          >
            Multidisciplinary Creative &amp; Storyteller.
          </p>
        </div>

        {/* Right: contact CTA */}
        <div style={{ textAlign: 'right' }}>
          <p
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '11px',
              fontWeight: 500,
              letterSpacing: '0.2em',
              color: 'rgba(255,255,255,0.3)',
              marginBottom: '12px',
            }}
          >
            CONTACT
          </p>
          <a
            href="mailto:hello@alexchen.co"
            onClick={(e) => {
              e.preventDefault();
              window.App.transitionTo('contact');
            }}
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '18px',
              fontWeight: 400,
              color: '#FFFFFF',
              textDecoration: 'none',
              letterSpacing: '0.01em',
              transition: 'opacity 0.15s',
            }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.opacity = '0.55'; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.opacity = '1'; }}
          >
            hello@alexchen.co
          </a>
        </div>
      </div>

      {/* Nav links */}
      <div
        style={{
          display: 'flex',
          gap: '32px',
          borderTop: '1px solid rgba(255,255,255,0.08)',
          paddingTop: '32px',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <div style={{ display: 'flex', gap: '32px' }}>
          {NAV_ITEMS.map((item) => (
            <button
              key={item.label}
              onClick={() => {
                if (item.kind === 'archive') {
                  onOpenArchive();
                } else if (item.kind === 'page') {
                  window.App.transitionTo(item.page);
                } else {
                  scrollToId(item.scrollTo);
                }
              }}
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '11px',
                fontWeight: 500,
                letterSpacing: '0.1em',
                color: 'rgba(255,255,255,0.35)',
                background: 'transparent',
                border: 'none',
                cursor: 'pointer',
                padding: 0,
                transition: 'color 0.15s',
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = '#FFFFFF'; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.35)'; }}
            >
              {item.label}
            </button>
          ))}
        </div>
        <p
          style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: '11px',
            color: 'rgba(255,255,255,0.2)',
            letterSpacing: '0.05em',
          }}
        >
          &copy; 2026 J. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function IndexPage() {
  const { cities, designWorks, services, isArchiveOpen, setIsArchiveOpen } = useIndexStore();

  const handleOpenArchive = useCallback(() => setIsArchiveOpen(true), [setIsArchiveOpen]);
  const handleCloseArchive = useCallback(() => setIsArchiveOpen(false), [setIsArchiveOpen]);
  const handleToggleArchive = useCallback(() => setIsArchiveOpen(!isArchiveOpen), [isArchiveOpen, setIsArchiveOpen]);

  return (
    <div
      className="antialiased"
      style={{ background: '#FFFFFF', fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif' }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Inter:wght@300;400;500;600;700;800&display=swap&display=swap');
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { display: none; }
        html { scroll-behavior: smooth; }
        @keyframes btn-spin {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }
        @keyframes marquee {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
      `}</style>

      {/* Top nav */}
      <TopNav isArchiveOpen={isArchiveOpen} onToggleArchive={handleToggleArchive} />

      {/* Archive drawer */}
      <ArchiveDrawer isOpen={isArchiveOpen} onClose={handleCloseArchive} />

      <HeroSection onOpenArchive={handleOpenArchive} />
      <FootprintsSection cities={cities} />
      <DesignArchiveSection works={designWorks} onOpenArchive={handleOpenArchive} />
      <ServicesSection services={services} />
      <Footer onOpenArchive={handleOpenArchive} />
    </div>
  );
}
