import React, { useRef, useCallback, useEffect, useState } from 'react';
import useArchiveStore from '../stores/archive.store';

// ─── Scatter photo data ────────────────────────────────────────────────────────

interface ScatterPhoto {
  id: string;
  slug: string;
  src: string;
  width: number;
  top: number;
  left: number;
  aspectRatio: 'portrait' | 'landscape' | 'square';
}

// 13 photos scattered across a 2400×1800 canvas
// Center of canvas is approximately (1200, 900) — "Archive" text lives there
const SCATTER_PHOTOS: ScatterPhoto[] = [
  // Top-left cluster
  {
    id: 'sp1',
    slug: 'brand-systems',
    src: 'https://images.unsplash.com/photo-1712821125604-4ca6b1f86488?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
    width: 300,
    top: 60,
    left: 80,
    aspectRatio: 'portrait',
  },
  {
    id: 'sp2',
    slug: 'ai-interfaces',
    src: 'https://images.unsplash.com/photo-1559678219-4521af6d956b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
    width: 420,
    top: 120,
    left: 460,
    aspectRatio: 'landscape',
  },
  // Top-right area
  {
    id: 'sp3',
    slug: 'editorial-series',
    src: 'https://images.unsplash.com/photo-1648046016726-9260b555902b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
    width: 260,
    top: 40,
    left: 1020,
    aspectRatio: 'portrait',
  },
  {
    id: 'sp4',
    slug: 'crypto-visual',
    src: 'https://images.unsplash.com/photo-1544955312-a2d74ec45633?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
    width: 380,
    top: 80,
    left: 1420,
    aspectRatio: 'landscape',
  },
  // Far right, partially off-canvas edge feel
  {
    id: 'sp5',
    slug: 'urban-fragments',
    src: 'https://images.unsplash.com/photo-1631330612137-07b3a03f7cf1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
    width: 280,
    top: 300,
    left: 1920,
    aspectRatio: 'portrait',
  },
  // Left edge, mid-height
  {
    id: 'sp6',
    slug: 'motion-identity',
    src: 'https://images.unsplash.com/photo-1653830107226-c4d29d9497bb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
    width: 240,
    top: 500,
    left: -30,
    aspectRatio: 'portrait',
  },
  // Center-left (flanking the title)
  {
    id: 'sp7',
    slug: 'light-studies',
    src: 'https://images.unsplash.com/photo-1621109246687-10ae613f2d8e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
    width: 320,
    top: 600,
    left: 340,
    aspectRatio: 'landscape',
  },
  // Center-right (flanking the title)
  {
    id: 'sp8',
    slug: 'color-field',
    src: 'https://images.unsplash.com/photo-1553531768-4ce3fb0b07fe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
    width: 260,
    top: 560,
    left: 1580,
    aspectRatio: 'portrait',
  },
  // Lower area
  {
    id: 'sp9',
    slug: 'spatial-types',
    src: 'https://images.unsplash.com/photo-1741503090923-3caace75e1dd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
    width: 460,
    top: 1020,
    left: 100,
    aspectRatio: 'landscape',
  },
  {
    id: 'sp10',
    slug: 'texture-studies',
    src: 'https://images.unsplash.com/photo-1712462406339-353757783ccb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
    width: 300,
    top: 1060,
    left: 700,
    aspectRatio: 'portrait',
  },
  {
    id: 'sp11',
    slug: 'chrome-series',
    src: 'https://images.unsplash.com/photo-1772877353937-a68968afd742?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
    width: 400,
    top: 980,
    left: 1120,
    aspectRatio: 'landscape',
  },
  {
    id: 'sp12',
    slug: 'figure-ground',
    src: 'https://images.unsplash.com/photo-1653751432128-5e2d2a7a83f1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
    width: 270,
    top: 1100,
    left: 1640,
    aspectRatio: 'portrait',
  },
  // Bottom stragglers
  {
    id: 'sp13',
    slug: 'void-matter',
    src: 'https://images.unsplash.com/photo-1563205237-317f340dce83?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
    width: 350,
    top: 1380,
    left: 500,
    aspectRatio: 'landscape',
  },
];

// Aspect ratio helper → height given width
function photoHeight(width: number, ratio: ScatterPhoto['aspectRatio']): number {
  if (ratio === 'portrait') return Math.round(width * 1.38);
  if (ratio === 'landscape') return Math.round(width * 0.67);
  return width;
}

// ─── Nav ─────────────────────────────────────────────────────────────────────

function Nav() {
  const navItems = [
    { label: 'ARCHIVE', action: () => window.App.transitionTo('archive') },
    { label: 'ABOUT', action: () => window.App.transitionTo('about') },
    { label: 'FOOTPRINTS', action: () => window.App.transitionTo('index') },
    { label: 'SERVICES', action: () => window.App.transitionTo('index') },
    { label: 'CONTACT', action: () => window.App.transitionTo('index') },
  ];

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: '56px',
        padding: '0 48px',
        background: 'rgba(255,255,255,0.97)',
        borderBottom: '1px solid rgba(10,10,10,0.07)',
      }}
    >
      <button
        onClick={() => window.App.transitionTo('index')}
        style={{
          fontFamily: "'Bebas Neue', 'Anton', Impact, sans-serif",
          fontSize: '18px',
          fontWeight: 900,
          color: '#0A0A0A',
          background: 'transparent',
          border: 'none',
          cursor: 'pointer',
          padding: 0,
          letterSpacing: '0.02em',
        }}
      >
        J.
      </button>
      <nav style={{ display: 'flex', alignItems: 'center', gap: '40px' }}>
        {navItems.map(({ label, action }) => (
          <button
            key={label}
            onClick={action}
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '12px',
              fontWeight: label === 'ARCHIVE' ? 600 : 400,
              letterSpacing: '0.1em',
              color: label === 'ARCHIVE' ? '#0A0A0A' : 'rgba(10,10,10,0.45)',
              background: 'transparent',
              border: 'none',
              cursor: 'pointer',
              padding: 0,
              textDecoration: label === 'ARCHIVE' ? 'underline' : 'none',
              textUnderlineOffset: '3px',
            }}
            onMouseEnter={(e) => {
              if (label !== 'ARCHIVE') (e.currentTarget as HTMLElement).style.color = '#0A0A0A';
            }}
            onMouseLeave={(e) => {
              if (label !== 'ARCHIVE') (e.currentTarget as HTMLElement).style.color = 'rgba(10,10,10,0.45)';
            }}
          >
            {label}
          </button>
        ))}
      </nav>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function ArchivePage() {
  const { isDragging, hoveredSlug, setIsDragging, setHoveredSlug } = useArchiveStore();

  // Canvas pan state
  const [panX, setPanX] = useState(0);
  const [panY, setPanY] = useState(0);
  const dragStart = useRef({ x: 0, y: 0, panX: 0, panY: 0 });
  const viewportRef = useRef<HTMLDivElement>(null);

  // Touch drag support
  const touchStart = useRef({ x: 0, y: 0, panX: 0, panY: 0 });

  const onMouseDown = useCallback((e: React.MouseEvent) => {
    // Only drag on the backdrop / canvas — not photo clicks
    setIsDragging(true);
    dragStart.current = { x: e.clientX, y: e.clientY, panX, panY };
  }, [panX, panY, setIsDragging]);

  const onMouseMove = useCallback((e: React.MouseEvent) => {
    if (!isDragging) return;
    const dx = e.clientX - dragStart.current.x;
    const dy = e.clientY - dragStart.current.y;
    setPanX(dragStart.current.panX + dx);
    setPanY(dragStart.current.panY + dy);
  }, [isDragging]);

  const stopDrag = useCallback(() => {
    setIsDragging(false);
  }, [setIsDragging]);

  const onTouchStart = useCallback((e: React.TouchEvent) => {
    const t = e.touches[0];
    touchStart.current = { x: t.clientX, y: t.clientY, panX, panY };
    setIsDragging(true);
  }, [panX, panY, setIsDragging]);

  const onTouchMove = useCallback((e: React.TouchEvent) => {
    const t = e.touches[0];
    const dx = t.clientX - touchStart.current.x;
    const dy = t.clientY - touchStart.current.y;
    setPanX(touchStart.current.panX + dx);
    setPanY(touchStart.current.panY + dy);
  }, []);

  const onTouchEnd = useCallback(() => {
    setIsDragging(false);
  }, [setIsDragging]);

  // Canvas size
  const CANVAS_W = 2400;
  const CANVAS_H = 1800;

  // Center the canvas on initial mount so the "Archive" title is visible
  useEffect(() => {
    const vp = viewportRef.current;
    if (!vp) return;
    const vpW = vp.offsetWidth;
    const vpH = vp.offsetHeight;
    // Center of canvas to center of viewport
    setPanX((vpW - CANVAS_W) / 2);
    setPanY((vpH - CANVAS_H) / 2);
  }, []);

  return (
    <div
      className="antialiased"
      style={{
        background: '#FFFFFF',
        fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif',
        height: '100vh',
        overflow: 'hidden',
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Inter:wght@300;400;500;600;700&display=swap');
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { display: none; }
      `}</style>

      <Nav />

      {/* ── Viewport (overflow hidden, fills below nav) ── */}
      <div
        ref={viewportRef}
        onMouseDown={onMouseDown}
        onMouseMove={onMouseMove}
        onMouseUp={stopDrag}
        onMouseLeave={stopDrag}
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
        style={{
          position: 'relative',
          top: '56px',
          width: '100%',
          height: 'calc(100vh - 56px)',
          overflow: 'hidden',
          cursor: isDragging ? 'grabbing' : 'grab',
          userSelect: 'none',
          background: '#FFFFFF',
        }}
      >
        {/* ── Pannable canvas ── */}
        <div
          style={{
            position: 'absolute',
            width: `${CANVAS_W}px`,
            height: `${CANVAS_H}px`,
            top: 0,
            left: 0,
            transform: `translate(${panX}px, ${panY}px)`,
            willChange: 'transform',
          }}
        >
          {/* Decorative dot — upper area */}
          <div
            style={{
              position: 'absolute',
              top: 180,
              left: 680,
              width: '10px',
              height: '10px',
              borderRadius: '50%',
              background: '#0A0A0A',
              zIndex: 5,
            }}
          />

          {/* ── "Archive" mega title ── */}
          <div
            style={{
              position: 'absolute',
              top: '44%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              textAlign: 'center',
              zIndex: 2,
              pointerEvents: 'none',
            }}
          >
            <div
              style={{
                fontFamily: "'Bebas Neue', 'Anton', Impact, sans-serif",
                fontSize: 'clamp(160px, 18vw, 280px)',
                fontWeight: 900,
                letterSpacing: '-0.02em',
                lineHeight: 0.88,
                color: '#0A0A0A',
                whiteSpace: 'nowrap',
              }}
            >
              Archive
            </div>
            <div
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '13px',
                fontWeight: 400,
                color: 'rgba(10,10,10,0.45)',
                letterSpacing: '0.05em',
                marginTop: '16px',
              }}
            >
              scroll / drag
            </div>
          </div>

          {/* ── Scattered photos ── */}
          {SCATTER_PHOTOS.map((photo) => {
            const h = photoHeight(photo.width, photo.aspectRatio);
            const isHovered = hoveredSlug === photo.slug;

            return (
              <div
                key={photo.id}
                onClick={() => window.App.transitionTo('archivedetail', { slug: photo.slug })}
                onMouseEnter={() => setHoveredSlug(photo.slug)}
                onMouseLeave={() => setHoveredSlug('')}
                style={{
                  position: 'absolute',
                  top: photo.top,
                  left: photo.left,
                  width: `${photo.width}px`,
                  height: `${h}px`,
                  overflow: 'hidden',
                  zIndex: isHovered ? 10 : 3,
                  cursor: 'pointer',
                  boxShadow: 'var(--shadow-md)',
                }}
              >
                <img
                  src={photo.src}
                  alt={photo.slug}
                  draggable={false}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    display: 'block',
                    opacity: isHovered ? 1 : 0.85,
                    transition: 'opacity 0.25s ease',
                  }}
                />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
