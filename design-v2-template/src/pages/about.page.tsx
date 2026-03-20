import React from 'react';
import { motion } from 'framer-motion';
import useAboutStore from '../stores/about.store';

export default function AboutPage() {
  const { navFocused, setNavFocused } = useAboutStore();

  const navItems = [
    { label: 'ABOUT',      action: () => window.App.transitionTo('about')      },
    { label: 'FOOTPRINTS', action: () => window.App.transitionTo('footprints') },
    { label: 'SERVICES',   action: () => window.App.transitionTo('services')   },
    { label: 'CONTACT',    action: () => window.App.transitionTo('contact')    },
  ];

  const infoGrid = [
    { label: 'Based in', value: 'Global' },
    { label: 'Focus', value: 'AI · Crypto · Brand' },
    { label: 'Available for', value: 'Design · BD · Strategy' },
    { label: 'Contact', value: 'hello@jstudio.co' },
  ];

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

      {/* Nav — top right, no fixed header, inline with content */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'flex-end',
          padding: '32px 48px 0',
        }}
      >
        <nav
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '40px',
            opacity: navFocused ? 1 : 0.85,
            transition: 'opacity 0.2s',
          }}
          onMouseEnter={() => setNavFocused(true)}
          onMouseLeave={() => setNavFocused(false)}
        >
          {navItems.map(({ label, action }) => (
            <button
              key={label}
              onClick={action}
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '12px',
                fontWeight: label === 'ABOUT' ? 600 : 400,
                letterSpacing: '0.1em',
                color: label === 'ABOUT' ? '#0A0A0A' : navFocused ? '#0A0A0A' : 'rgba(10,10,10,0.45)',
                background: 'transparent',
                border: 'none',
                cursor: 'pointer',
                padding: 0,
                textDecoration: label === 'ABOUT' ? 'underline' : 'none',
                textUnderlineOffset: '3px',
                transition: 'color 0.15s',
              }}
            >
              {label}
            </button>
          ))}
        </nav>
      </div>

      {/* ── Massive display text ── */}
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
            <div>I am</div>
            <div>Jackie.</div>
          </div>
        </motion.div>
      </div>

      {/* ── Body paragraphs ── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
        style={{
          padding: '72px 48px 0',
          maxWidth: '520px',
        }}
      >
        <p
          style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: '17px',
            fontWeight: 400,
            lineHeight: 1.75,
            color: '#1C1917',
            marginBottom: '28px',
            letterSpacing: '-0.005em',
          }}
        >
          Jackie is a designer and operator working across AI, crypto, and brand. Focused on taste, technology, and systems — building things that feel right and last.
        </p>

        <p
          style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: '17px',
            fontWeight: 400,
            lineHeight: 1.75,
            color: '#1C1917',
            marginBottom: '0',
            letterSpacing: '-0.005em',
          }}
        >
          This site is a personal archive of work, travel, and ideas. If something here resonates,{' '}
          <button
            onClick={() => window.App.transitionTo('contact')}
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '17px',
              fontWeight: 400,
              color: '#0A0A0A',
              background: 'transparent',
              border: 'none',
              cursor: 'pointer',
              textDecoration: 'underline',
              textUnderlineOffset: '3px',
              padding: 0,
              letterSpacing: '-0.005em',
            }}
          >
            reach out.
          </button>
        </p>
      </motion.div>

      {/* ── Info grid ── */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        style={{ padding: '64px 48px 80px' }}
      >
        <div
          style={{
            height: '1px',
            background: 'rgba(10,10,10,0.1)',
            marginBottom: '40px',
          }}
        />
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, auto)',
            gap: '16px 80px',
            width: 'fit-content',
          }}
        >
          {infoGrid.map(({ label, value }) => (
            <div key={label} style={{ display: 'flex', alignItems: 'baseline', gap: '24px', minWidth: '280px' }}>
              <span
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '13px',
                  fontWeight: 400,
                  color: '#6B7280',
                  letterSpacing: '0.01em',
                  width: '108px',
                  flexShrink: 0,
                }}
              >
                {label}
              </span>
              <span
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '13px',
                  fontWeight: 500,
                  color: '#0A0A0A',
                  letterSpacing: '-0.005em',
                }}
              >
                {value}
              </span>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
