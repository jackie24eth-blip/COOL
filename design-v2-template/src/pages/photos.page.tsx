import React, { useRef, useEffect, useCallback, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import usePhotosStore from '../stores/photos.store';

// ─── Scatter layout photo data ────────────────────────────────────────────────

interface ScatterPhoto {
  id: string;
  src: string;
  width: number;
  top: number;
  left: number;
  isPortrait: boolean;
}

const SCATTER_PHOTOS: ScatterPhoto[] = [
  // Portrait photos (width / height = 2:3)
  { id: 'sp1',  src: 'https://images.unsplash.com/photo-1764698192198-4cfb7188c6d5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600', width: 280, top: 80,  left: 60,   isPortrait: true  },
  { id: 'sp2',  src: 'https://images.unsplash.com/photo-1763551229510-d477a99acc58?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600', width: 320, top: 440, left: 20,   isPortrait: true  },
  { id: 'sp3',  src: 'https://images.unsplash.com/photo-1654097115079-5747760e96e0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600', width: 240, top: 960, left: 140,  isPortrait: true  },
  { id: 'sp4',  src: 'https://images.unsplash.com/photo-1770062422145-c4c08e1f5cc5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600', width: 380, top: 60,  left: 860,  isPortrait: true  },
  { id: 'sp5',  src: 'https://images.unsplash.com/photo-1761882317296-e7956a19aabd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600', width: 300, top: 700, left: 780,  isPortrait: true  },
  { id: 'sp6',  src: 'https://images.unsplash.com/photo-1770062422093-ae32c8fed2a3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600', width: 260, top: 100, left: 1620, isPortrait: true  },
  { id: 'sp7',  src: 'https://images.unsplash.com/photo-1749215056698-bb4c38995fa9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600', width: 340, top: 560, left: 1480, isPortrait: true  },
  { id: 'sp8',  src: 'https://images.unsplash.com/photo-1693903395525-dcdf17566d0c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600', width: 290, top: 1100, left: 700,  isPortrait: true },
  // Landscape photos (width / height = 3:2)
  { id: 'sl1',  src: 'https://images.unsplash.com/photo-1636033941622-fbe55c59814e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800', width: 440, top: 300, left: 340,  isPortrait: false },
  { id: 'sl2',  src: 'https://images.unsplash.com/photo-1752447844280-d5d77c2d0eda?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800', width: 380, top: 820, left: 420,  isPortrait: false },
  { id: 'sl3',  src: 'https://images.unsplash.com/photo-1599826095905-51b40d6086ef?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800', width: 420, top: 120, left: 1180, isPortrait: false },
  { id: 'sl4',  src: 'https://images.unsplash.com/photo-1772443327318-e34f4c8cfd51?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800', width: 450, top: 480, left: 1100, isPortrait: false },
  { id: 'sl5',  src: 'https://images.unsplash.com/photo-1625013647517-0786d57b1703?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800', width: 400, top: 1000, left: 1300, isPortrait: false },
  { id: 'sl6',  src: 'https://images.unsplash.com/photo-1496179767723-3e2c77660f6b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800', width: 360, top: 200, left: 2000, isPortrait: false },
  { id: 'sl7',  src: 'https://images.unsplash.com/photo-1610011392621-5ac2561e4bf9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800', width: 430, top: 700, left: 1900, isPortrait: false },
];

// ─── Component ────────────────────────────────────────────────────────────────

export default function PhotosPage() {
  const { isDragging, panX, panY, setIsDragging, setPan } = usePhotosStore();
  // Note: photos are hardcoded as SCATTER_PHOTOS for the scatter layout design

  const containerRef = useRef<HTMLDivElement>(null);
  const dragStartRef = useRef({ x: 0, y: 0, panX: 0, panY: 0 });

  // Local hover state (transient)
  const [hoveredId, setHoveredId] = useState<string>('');

  // ── Mouse drag ──
  const onMouseDown = useCallback(
    (e: React.MouseEvent) => {
      setIsDragging(true);
      dragStartRef.current = { x: e.clientX, y: e.clientY, panX, panY };
    },
    [panX, panY, setIsDragging]
  );

  const onMouseMove = useCallback(
    (e: React.MouseEvent) => {
      if (!isDragging) return;
      e.preventDefault();
      const dx = e.clientX - dragStartRef.current.x;
      const dy = e.clientY - dragStartRef.current.y;
      // Clamp so canvas doesn't go too far right/down
      const newX = Math.min(0, Math.max(-1600, dragStartRef.current.panX + dx));
      const newY = Math.min(0, Math.max(-1000, dragStartRef.current.panY + dy));
      setPan(newX, newY);
    },
    [isDragging, setPan]
  );

  const stopDrag = useCallback(() => {
    setIsDragging(false);
  }, [setIsDragging]);

  // ── Touch drag ──
  const onTouchStart = useCallback(
    (e: React.TouchEvent) => {
      const t = e.touches[0];
      setIsDragging(true);
      dragStartRef.current = { x: t.clientX, y: t.clientY, panX, panY };
    },
    [panX, panY, setIsDragging]
  );

  const onTouchMove = useCallback(
    (e: React.TouchEvent) => {
      if (!isDragging) return;
      const t = e.touches[0];
      const dx = t.clientX - dragStartRef.current.x;
      const dy = t.clientY - dragStartRef.current.y;
      const newX = Math.min(0, Math.max(-1600, dragStartRef.current.panX + dx));
      const newY = Math.min(0, Math.max(-1000, dragStartRef.current.panY + dy));
      setPan(newX, newY);
    },
    [isDragging, setPan]
  );

  const stopTouchDrag = useCallback(() => {
    setIsDragging(false);
  }, [setIsDragging]);

  // Listen for global mouseup to stop drag even when released outside container
  useEffect(() => {
    const handler = () => setIsDragging(false);
    window.addEventListener('mouseup', handler);
    window.addEventListener('touchend', handler);
    return () => {
      window.removeEventListener('mouseup', handler);
      window.removeEventListener('touchend', handler);
    };
  }, [setIsDragging]);

  return (
    <div
      className="antialiased"
      style={{
        background: '#FFFFFF',
        fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif',
        width: '100vw',
        height: '100vh',
        overflow: 'hidden',
        position: 'relative',
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Inter:wght@300;400;500;600;700&display=swap');
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { display: none; }
      `}</style>

      {/* Fixed UI layer — back button & labels */}
      <div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          pointerEvents: 'none',
        }}
      >
        {/* Back button */}
        <div style={{ position: 'absolute', top: '24px', left: '32px', pointerEvents: 'all' }}>
          <button
            onClick={() => window.App.transitionTo('archive')}
            className="flex items-center gap-2 transition-opacity duration-200"
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '13px',
              color: 'rgba(10,10,10,0.45)',
              background: 'transparent',
              border: 'none',
              cursor: 'pointer',
              letterSpacing: '0.01em',
              padding: 0,
            }}
            onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = '#0A0A0A')}
            onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = 'rgba(10,10,10,0.45)')}
          >
            <ArrowLeft size={14} />
            Archive
          </button>
        </div>

        {/* Black dot — top left accent */}
        <div
          style={{
            position: 'absolute',
            top: '26px',
            left: '120px',
            width: '8px',
            height: '8px',
            borderRadius: '50%',
            background: '#0A0A0A',
          }}
        />
      </div>

      {/* Drag canvas */}
      <div
        ref={containerRef}
        style={{
          width: '100%',
          height: '100%',
          cursor: isDragging ? 'grabbing' : 'grab',
          userSelect: 'none',
          WebkitUserSelect: 'none',
        }}
        onMouseDown={onMouseDown}
        onMouseMove={onMouseMove}
        onMouseUp={stopDrag}
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={stopTouchDrag}
      >
        {/* Inner canvas — absolutely positioned, translates with pan */}
        <div
          style={{
            position: 'absolute',
            width: '2500px',
            height: '1900px',
            transform: `translate(${panX}px, ${panY}px)`,
            transition: isDragging ? 'none' : 'transform 0.05s ease-out',
            willChange: 'transform',
          }}
        >
          {/* "Archive" mega text — background layer */}
          <div
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              zIndex: 0,
              pointerEvents: 'none',
            }}
          >
            <span
              style={{
                fontFamily: "'Bebas Neue', 'Anton', Impact, sans-serif",
                fontSize: 'clamp(120px, 20vw, 280px)',
                fontWeight: 900,
                letterSpacing: '-0.02em',
                color: '#0A0A0A',
                lineHeight: 1,
                display: 'block',
                whiteSpace: 'nowrap',
              }}
            >
              Archive
            </span>
            <p
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '14px',
                color: 'rgba(10,10,10,0.4)',
                letterSpacing: '0.05em',
                textAlign: 'center',
                marginTop: '12px',
              }}
            >
              scroll / drag
            </p>
          </div>

          {/* Scattered photos */}
          {SCATTER_PHOTOS.map((photo) => {
            const height = photo.isPortrait
              ? Math.round(photo.width * (3 / 2))
              : Math.round(photo.width * (2 / 3));
            const isHovered = hoveredId === photo.id;
            return (
              <div
                key={photo.id}
                style={{
                  position: 'absolute',
                  top: `${photo.top}px`,
                  left: `${photo.left}px`,
                  width: `${photo.width}px`,
                  height: `${height}px`,
                  zIndex: isHovered ? 20 : 10,
                  transition: 'opacity 0.2s ease',
                  opacity: isHovered ? 1 : 0.9,
                }}
                onMouseEnter={() => setHoveredId(photo.id)}
                onMouseLeave={() => setHoveredId('')}
              >
                <img
                  src={photo.src}
                  alt=""
                  draggable={false}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    display: 'block',
                    pointerEvents: 'none',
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
