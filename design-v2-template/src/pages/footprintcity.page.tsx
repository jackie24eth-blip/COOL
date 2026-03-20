import React, { useRef, useCallback, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import useFootprintCityStore from '../stores/footprintcity.store';
import type { CityCard } from '../stores/footprintcity.store';

// ─── Photo Carousel ─────────────────────────────────────────────────────────

interface PhotoCarouselProps {
  photos: string[];
  title: string;
  height?: string;
}

function PhotoCarousel({ photos, title, height = '100%' }: PhotoCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const hasMultiple = photos.length > 1;

  const goNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIndex((i) => (i + 1) % photos.length);
  };

  const goPrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIndex((i) => (i - 1 + photos.length) % photos.length);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(dx) > 30) {
      if (dx < 0) setCurrentIndex((i) => (i + 1) % photos.length);
      else setCurrentIndex((i) => (i - 1 + photos.length) % photos.length);
    }
    touchStartX.current = null;
  };

  return (
    <div
      style={{ position: 'relative', width: '100%', height, overflow: 'hidden' }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Images */}
      <AnimatePresence mode="wait">
        <motion.img
          key={currentIndex}
          src={photos[currentIndex]}
          alt={title}
          draggable={false}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
        />
      </AnimatePresence>

      {/* Prev/Next arrows — only if multiple photos, shown on hover */}
      {hasMultiple && (
        <>
          <AnimatePresence>
            {isHovered && (
              <>
                {/* Prev arrow */}
                <motion.button
                  key="prev"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.15 }}
                  onClick={goPrev}
                  style={{
                    position: 'absolute',
                    left: '10px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    width: '30px',
                    height: '30px',
                    borderRadius: '50%',
                    background: 'rgba(0,0,0,0.52)',
                    border: 'none',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#FFFFFF',
                    fontSize: '16px',
                    lineHeight: 1,
                    zIndex: 5,
                    padding: 0,
                  }}
                >
                  ‹
                </motion.button>

                {/* Next arrow */}
                <motion.button
                  key="next"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.15 }}
                  onClick={goNext}
                  style={{
                    position: 'absolute',
                    right: '10px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    width: '30px',
                    height: '30px',
                    borderRadius: '50%',
                    background: 'rgba(0,0,0,0.52)',
                    border: 'none',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#FFFFFF',
                    fontSize: '16px',
                    lineHeight: 1,
                    zIndex: 5,
                    padding: 0,
                  }}
                >
                  ›
                </motion.button>
              </>
            )}
          </AnimatePresence>

          {/* Dot indicators — always visible at bottom of image area */}
          <div
            style={{
              position: 'absolute',
              bottom: '10px',
              left: 0,
              right: 0,
              display: 'flex',
              justifyContent: 'center',
              gap: '5px',
              zIndex: 5,
            }}
          >
            {photos.map((_, i) => (
              <button
                key={i}
                onClick={(e) => { e.stopPropagation(); setCurrentIndex(i); }}
                style={{
                  width: i === currentIndex ? '16px' : '6px',
                  height: '6px',
                  borderRadius: '3px',
                  background: i === currentIndex ? '#FFFFFF' : 'rgba(255,255,255,0.45)',
                  border: 'none',
                  cursor: 'pointer',
                  padding: 0,
                  transition: 'width 0.2s ease, background 0.2s ease',
                  flexShrink: 0,
                }}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

// ─── Card components ────────────────────────────────────────────────────────

function PhotoCard({ card }: { card: CityCard }) {
  const photos = card.photos?.length ? card.photos : (card.image ? [card.image] : []);
  return (
    <div
      style={{
        width: '320px',
        height: '420px',
        flexShrink: 0,
        border: '1px solid #0A0A0A',
        background: '#FFFFFF',
        position: 'relative',
        overflow: 'hidden',
        scrollSnapAlign: 'start',
        boxShadow: 'var(--shadow-sm)',
      }}
    >
      {photos.length > 0 && (
        <PhotoCarousel photos={photos} title={card.title} height="100%" />
      )}
      {/* Title overlay at bottom */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          padding: '32px 20px 20px',
          background: 'linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 100%)',
          pointerEvents: 'none',
          zIndex: 10,
        }}
      >
        <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '14px', fontWeight: 500, color: '#FFFFFF', letterSpacing: '-0.01em' }}>
          {card.title}
        </p>
      </div>
    </div>
  );
}

function FoodCard({ card }: { card: CityCard }) {
  const photos = card.photos?.length ? card.photos : (card.image ? [card.image] : []);
  return (
    <div
      style={{
        width: '320px',
        height: '420px',
        flexShrink: 0,
        border: '1px solid #0A0A0A',
        background: '#FFFFFF',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        scrollSnapAlign: 'start',
        boxShadow: 'var(--shadow-sm)',
      }}
    >
      {/* Image — top 65% with carousel if multiple */}
      <div style={{ height: '65%', overflow: 'hidden', flexShrink: 0, position: 'relative' }}>
        {photos.length > 0 && (
          <PhotoCarousel photos={photos} title={card.title} height="100%" />
        )}
      </div>
      {/* Text — bottom 35% */}
      <div style={{ flex: 1, padding: '20px', display: 'flex', flexDirection: 'column', justifyContent: 'center', borderTop: '1px solid rgba(10,10,10,0.08)' }}>
        <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '15px', fontWeight: 600, color: '#0A0A0A', letterSpacing: '-0.01em', marginBottom: '8px' }}>
          {card.title}
        </p>
        <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '13px', fontWeight: 400, color: 'rgba(10,10,10,0.55)', lineHeight: 1.5 }}>
          {card.foodNote}
        </p>
      </div>
    </div>
  );
}

function VideoCard({ card }: { card: CityCard }) {
  return (
    <div
      style={{
        width: '320px',
        height: '420px',
        flexShrink: 0,
        border: '1px solid #0A0A0A',
        background: '#0A0A0A',
        position: 'relative',
        overflow: 'hidden',
        scrollSnapAlign: 'start',
        boxShadow: 'var(--shadow-sm)',
      }}
    >
      {card.image && (
        <img
          src={card.image}
          alt={card.title}
          draggable={false}
          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', opacity: 0.7 }}
        />
      )}
      {/* Play button overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexDirection: 'column',
          gap: '16px',
        }}
      >
        <div
          style={{
            width: '64px',
            height: '64px',
            borderRadius: '50%',
            background: 'rgba(255,255,255,0.92)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: 'var(--shadow-lg)',
          }}
        >
          <span style={{ fontSize: '22px', color: '#0A0A0A', marginLeft: '3px', lineHeight: 1 }}>&#9654;</span>
        </div>
      </div>
      {/* Title overlay */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          padding: '20px',
          background: 'linear-gradient(to top, rgba(0,0,0,0.75) 0%, transparent 100%)',
        }}
      >
        <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '14px', fontWeight: 500, color: '#FFFFFF', letterSpacing: '-0.01em' }}>
          {card.title}
        </p>
      </div>
    </div>
  );
}

function NoteCard({ card }: { card: CityCard }) {
  return (
    <div
      style={{
        width: '320px',
        height: '420px',
        flexShrink: 0,
        border: '1px solid #0A0A0A',
        background: '#FFFFFF',
        padding: '32px 28px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        scrollSnapAlign: 'start',
        boxShadow: 'var(--shadow-sm)',
      }}
    >
      <div>
        {card.date && (
          <p style={{ fontFamily: "'Playfair Display', serif", fontSize: '12px', fontStyle: 'italic', color: 'rgba(10,10,10,0.4)', marginBottom: '24px', letterSpacing: '0.02em' }}>
            {card.date}
          </p>
        )}
        <p style={{ fontFamily: "'Playfair Display', serif", fontSize: '18px', fontWeight: 400, lineHeight: 1.65, color: '#0A0A0A', letterSpacing: '-0.01em' }}>
          {card.note}
        </p>
      </div>
      <div style={{ height: '1px', background: 'rgba(10,10,10,0.12)' }} />
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function FootprintCityPage() {
  const { cityId, cityData } = useFootprintCityStore();
  const scrollRef = useRef<HTMLDivElement>(null);
  const dragStartRef = useRef({ x: 0, scrollLeft: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [isMouseDragging, setIsMouseDragging] = useState(false);

  const onMouseDown = useCallback((e: React.MouseEvent) => {
    const el = scrollRef.current;
    if (!el) return;
    setIsMouseDragging(true);
    setIsDragging(true);
    dragStartRef.current = { x: e.clientX, scrollLeft: el.scrollLeft };
  }, []);

  const onMouseMove = useCallback((e: React.MouseEvent) => {
    if (!isMouseDragging) return;
    const el = scrollRef.current;
    if (!el) return;
    e.preventDefault();
    const dx = e.clientX - dragStartRef.current.x;
    el.scrollLeft = dragStartRef.current.scrollLeft - dx;
  }, [isMouseDragging]);

  const stopDrag = useCallback(() => {
    setIsMouseDragging(false);
    setIsDragging(false);
  }, []);

  useEffect(() => {
    const handler = () => stopDrag();
    window.addEventListener('mouseup', handler);
    return () => window.removeEventListener('mouseup', handler);
  }, [stopDrag]);

  return (
    <div
      className="antialiased"
      style={{
        background: '#FFFFFF',
        fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;1,400&family=Inter:wght@300;400;500;600;700&display=swap');
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { display: none; }
      `}</style>

      {/* Top bar */}
      <div
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 30,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 48px',
          height: '56px',
          background: 'rgba(255,255,255,0.97)',
          borderBottom: '1px solid rgba(10,10,10,0.08)',
        }}
      >
        <button
          onClick={() => window.App.transitionTo('footprints')}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            fontFamily: 'Inter, sans-serif',
            fontSize: '13px',
            color: 'rgba(10,10,10,0.5)',
            background: 'transparent',
            border: 'none',
            cursor: 'pointer',
            padding: 0,
            letterSpacing: '0.01em',
          }}
          onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = '#0A0A0A')}
          onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = 'rgba(10,10,10,0.5)')}
        >
          <ArrowLeft size={14} />
          Footprints
        </button>

        <nav style={{ display: 'flex', alignItems: 'center', gap: '32px' }}>
          {[
            { label: 'ABOUT',      page: 'about'      },
            { label: 'FOOTPRINTS', page: 'footprints' },
            { label: 'SERVICES',   page: 'services'   },
            { label: 'CONTACT',    page: 'contact'    },
          ].map(({ label, page }) => (
            <button
              key={label}
              onClick={() => window.App.transitionTo(page)}
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '12px',
                fontWeight: label === 'FOOTPRINTS' ? 600 : 400,
                letterSpacing: '0.1em',
                color: label === 'FOOTPRINTS' ? '#0A0A0A' : 'rgba(10,10,10,0.45)',
                background: 'transparent',
                border: 'none',
                cursor: 'pointer',
                padding: 0,
                textDecoration: label === 'FOOTPRINTS' ? 'underline' : 'none',
                textUnderlineOffset: '3px',
              }}
            >
              {label}
            </button>
          ))}
        </nav>
      </div>

      {/* City Header */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        style={{ padding: '72px 48px 40px' }}
      >
        <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '12px', fontWeight: 500, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'rgba(10,10,10,0.4)', marginBottom: '12px' }}>
          {cityData.country}
        </p>
        <h1
          style={{
            fontFamily: "'Bebas Neue', 'Anton', Impact, sans-serif",
            fontSize: 'clamp(72px, 9vw, 140px)',
            fontWeight: 900,
            letterSpacing: '-0.02em',
            lineHeight: 0.9,
            color: '#0A0A0A',
            marginBottom: '0',
          }}
        >
          {cityData.name}
        </h1>
      </motion.div>

      {/* Horizontal rule */}
      <div style={{ height: '1px', background: 'rgba(10,10,10,0.1)', margin: '0 48px' }} />

      {/* Cards scrollable row */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        style={{ padding: '48px 0 64px', flex: 1 }}
      >
        <div
          ref={scrollRef}
          onMouseDown={onMouseDown}
          onMouseMove={onMouseMove}
          onMouseUp={stopDrag}
          style={{
            display: 'flex',
            gap: '16px',
            overflowX: 'auto',
            overflowY: 'hidden',
            padding: '8px 48px 24px',
            scrollSnapType: 'x mandatory',
            WebkitOverflowScrolling: 'touch',
            cursor: isDragging ? 'grabbing' : 'grab',
            userSelect: 'none',
          } as React.CSSProperties}
        >
          {cityData.cards.map((card) => {
            if (card.type === 'photo') return <PhotoCard key={card.id} card={card} />;
            if (card.type === 'food') return <FoodCard key={card.id} card={card} />;
            if (card.type === 'video') return <VideoCard key={card.id} card={card} />;
            if (card.type === 'note') return <NoteCard key={card.id} card={card} />;
            return null;
          })}

          {/* End spacer */}
          <div style={{ width: '32px', flexShrink: 0 }} />
        </div>

        {/* Scroll hint */}
        <div style={{ padding: '0 48px' }}>
          <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '12px', color: 'rgba(10,10,10,0.35)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
            {cityData.cards.length} CARDS — DRAG TO EXPLORE
          </p>
        </div>
      </motion.div>

      {/* Footer nav */}
      <div style={{ padding: '32px 48px', borderTop: '1px solid rgba(10,10,10,0.08)' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <button
            onClick={() => window.App.transitionTo('footprints')}
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '13px',
              color: 'rgba(10,10,10,0.5)',
              background: 'transparent',
              border: 'none',
              cursor: 'pointer',
              padding: 0,
              letterSpacing: '0.01em',
              textDecoration: 'underline',
              textUnderlineOffset: '3px',
            }}
            onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = '#0A0A0A')}
            onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = 'rgba(10,10,10,0.5)')}
          >
            All Footprints
          </button>
          <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '12px', color: 'rgba(10,10,10,0.3)' }}>
            &copy; 2026 J. Studio
          </span>
        </div>
      </div>
    </div>
  );
}
