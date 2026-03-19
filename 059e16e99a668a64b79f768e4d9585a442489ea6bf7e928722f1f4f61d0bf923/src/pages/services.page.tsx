import React from 'react';
import { motion } from 'framer-motion';
import useServicesStore from '../stores/services.store';

const NAV_ITEMS = [
  { label: 'ABOUT',      page: 'about'      },
  { label: 'FOOTPRINTS', page: 'footprints' },
  { label: 'SERVICES',   page: 'services'   },
  { label: 'CONTACT',    page: 'contact'    },
];

export default function ServicesPage() {
  const { services } = useServicesStore();

  return (
    <div
      className="antialiased min-h-screen"
      style={{
        background: '#FFFFFF',
        fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif',
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Inter:wght@300;400;500;600;700&display=swap');
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { display: none; }
      `}</style>

      {/* ── Nav ── */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'flex-end',
          padding: '32px 48px 0',
        }}
      >
        <nav style={{ display: 'flex', alignItems: 'center', gap: '40px' }}>
          {NAV_ITEMS.map(({ label, page }) => {
            const isActive = page === 'services';
            return (
              <button
                key={label}
                onClick={() => window.App.transitionTo(page)}
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '12px',
                  fontWeight: isActive ? 600 : 400,
                  letterSpacing: '0.1em',
                  color: isActive ? '#0A0A0A' : 'rgba(10,10,10,0.45)',
                  background: 'transparent',
                  border: 'none',
                  cursor: 'pointer',
                  padding: 0,
                  textDecoration: isActive ? 'underline' : 'none',
                  textUnderlineOffset: '3px',
                }}
                onMouseEnter={(e) => {
                  if (!isActive) (e.currentTarget as HTMLElement).style.color = '#0A0A0A';
                }}
                onMouseLeave={(e) => {
                  if (!isActive) (e.currentTarget as HTMLElement).style.color = 'rgba(10,10,10,0.45)';
                }}
              >
                {label}
              </button>
            );
          })}
        </nav>
      </div>

      {/* ── Heading ── */}
      <div style={{ padding: '40px 48px 0' }}>
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <div
            style={{
              fontFamily: "'Bebas Neue', 'Anton', Impact, sans-serif",
              fontSize: 'clamp(80px, 12vw, 160px)',
              fontWeight: 900,
              lineHeight: 0.9,
              letterSpacing: '-0.02em',
              color: '#0A0A0A',
            }}
          >
            Services
          </div>
        </motion.div>
      </div>

      {/* ── Top rule ── */}
      <div style={{ margin: '48px 48px 0', height: '1px', background: 'rgba(10,10,10,0.12)' }} />

      {/* ── Three columns ── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
        style={{
          padding: '64px 48px 0',
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '0',
        }}
      >
        {services.map((svc, i) => (
          <div
            key={svc.id}
            style={{
              paddingRight: i < services.length - 1 ? '48px' : '0',
              paddingLeft: i > 0 ? '48px' : '0',
              borderLeft: i > 0 ? '1px solid rgba(10,10,10,0.1)' : 'none',
            }}
          >
            <h3
              style={{
                fontFamily: "'Bebas Neue', 'Anton', Impact, sans-serif",
                fontSize: 'clamp(48px, 6vw, 80px)',
                fontWeight: 900,
                letterSpacing: '-0.01em',
                lineHeight: 0.9,
                color: '#0A0A0A',
                marginBottom: '20px',
              }}
            >
              {svc.title}
            </h3>
            <p
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '11px',
                fontWeight: 500,
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: 'rgba(10,10,10,0.4)',
                marginBottom: '20px',
              }}
            >
              {svc.subtitle}
            </p>
            <p
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '15px',
                lineHeight: 1.75,
                color: 'rgba(10,10,10,0.65)',
                marginBottom: '32px',
              }}
            >
              {svc.description}
            </p>
            <button
              onClick={() => window.App.transitionTo('contact')}
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '14px',
                fontWeight: 500,
                color: '#0A0A0A',
                background: 'transparent',
                border: 'none',
                padding: 0,
                cursor: 'pointer',
                textDecoration: 'none',
                letterSpacing: '0.01em',
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.opacity = '0.5';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.opacity = '1';
              }}
            >
              Get in Touch &rarr;
            </button>
          </div>
        ))}
      </motion.div>

      {/* ── Bottom rule ── */}
      <div style={{ margin: '64px 48px 0', height: '1px', background: 'rgba(10,10,10,0.12)' }} />

      {/* ── Footer ── */}
      <div
        style={{
          padding: '32px 48px 80px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <button
          onClick={() => window.App.transitionTo('index')}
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
          Home
        </button>
        <span
          style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: '12px',
            color: 'rgba(10,10,10,0.3)',
          }}
        >
          &copy; 2026 J. Studio
        </span>
      </div>
    </div>
  );
}
