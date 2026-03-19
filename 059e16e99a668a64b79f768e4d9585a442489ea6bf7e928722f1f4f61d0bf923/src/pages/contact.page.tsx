import React from 'react';
import { motion } from 'framer-motion';
import useContactStore from '../stores/contact.store';

const NAV_ITEMS = [
  { label: 'ABOUT',      page: 'about'      },
  { label: 'FOOTPRINTS', page: 'footprints' },
  { label: 'SERVICES',   page: 'services'   },
  { label: 'CONTACT',    page: 'contact'    },
];

export default function ContactPage() {
  const { name, email, message, submitted, setName, setEmail, setMessage, submit, reset } = useContactStore();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim() && email.trim() && message.trim()) {
      submit();
    }
  };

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
        input::placeholder, textarea::placeholder { color: rgba(10,10,10,0.3); }
        input:focus, textarea:focus { outline: none; border-color: #0A0A0A; }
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
            const isActive = page === 'contact';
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
            Let's Talk.
          </div>
        </motion.div>
      </div>

      {/* ── Content grid ── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
        style={{
          padding: '64px 48px 80px',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '80px',
          alignItems: 'start',
        }}
      >
        {/* ── Form ── */}
        <div>
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
            >
              <p
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '22px',
                  fontWeight: 600,
                  color: '#0A0A0A',
                  letterSpacing: '-0.01em',
                  marginBottom: '12px',
                }}
              >
                Message sent.
              </p>
              <p
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '15px',
                  lineHeight: 1.7,
                  color: 'rgba(10,10,10,0.55)',
                  marginBottom: '32px',
                }}
              >
                Thank you for reaching out. We'll be in touch shortly.
              </p>
              <button
                onClick={reset}
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '14px',
                  fontWeight: 500,
                  color: '#0A0A0A',
                  background: 'transparent',
                  border: 'none',
                  padding: 0,
                  cursor: 'pointer',
                  textDecoration: 'underline',
                  textUnderlineOffset: '3px',
                  letterSpacing: '0.01em',
                }}
              >
                Send another message &rarr;
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              {/* Name */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label
                  htmlFor="contact-name"
                  style={{
                    fontFamily: 'Inter, sans-serif',
                    fontSize: '11px',
                    fontWeight: 500,
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    color: 'rgba(10,10,10,0.45)',
                  }}
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  required
                  style={{
                    fontFamily: 'Inter, sans-serif',
                    fontSize: '15px',
                    color: '#0A0A0A',
                    background: '#FFFFFF',
                    border: '1px solid #0A0A0A',
                    borderRadius: 0,
                    padding: '12px 14px',
                    width: '100%',
                    transition: 'border-color 0.15s',
                  }}
                />
              </div>

              {/* Email */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label
                  htmlFor="contact-email"
                  style={{
                    fontFamily: 'Inter, sans-serif',
                    fontSize: '11px',
                    fontWeight: 500,
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    color: 'rgba(10,10,10,0.45)',
                  }}
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  required
                  style={{
                    fontFamily: 'Inter, sans-serif',
                    fontSize: '15px',
                    color: '#0A0A0A',
                    background: '#FFFFFF',
                    border: '1px solid #0A0A0A',
                    borderRadius: 0,
                    padding: '12px 14px',
                    width: '100%',
                    transition: 'border-color 0.15s',
                  }}
                />
              </div>

              {/* Message */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label
                  htmlFor="contact-message"
                  style={{
                    fontFamily: 'Inter, sans-serif',
                    fontSize: '11px',
                    fontWeight: 500,
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    color: 'rgba(10,10,10,0.45)',
                  }}
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="What's on your mind?"
                  required
                  rows={6}
                  style={{
                    fontFamily: 'Inter, sans-serif',
                    fontSize: '15px',
                    color: '#0A0A0A',
                    background: '#FFFFFF',
                    border: '1px solid #0A0A0A',
                    borderRadius: 0,
                    padding: '12px 14px',
                    width: '100%',
                    resize: 'vertical',
                    transition: 'border-color 0.15s',
                  }}
                />
              </div>

              {/* Send button */}
              <button
                type="submit"
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '14px',
                  fontWeight: 600,
                  letterSpacing: '0.06em',
                  textTransform: 'uppercase',
                  color: '#FFFFFF',
                  background: '#0A0A0A',
                  border: 'none',
                  borderRadius: 0,
                  padding: '16px 32px',
                  cursor: 'pointer',
                  alignSelf: 'flex-start',
                  transition: 'opacity 0.15s',
                }}
                onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.opacity = '0.75')}
                onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.opacity = '1')}
              >
                Send
              </button>
            </form>
          )}
        </div>

        {/* ── Contact info ── */}
        <div style={{ paddingTop: '8px' }}>
          <div style={{ height: '1px', background: 'rgba(10,10,10,0.12)', marginBottom: '40px' }} />

          <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
            <div>
              <p
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '11px',
                  fontWeight: 500,
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  color: 'rgba(10,10,10,0.4)',
                  marginBottom: '6px',
                }}
              >
                Email
              </p>
              <p
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '16px',
                  fontWeight: 500,
                  color: '#0A0A0A',
                  letterSpacing: '-0.01em',
                }}
              >
                hello@jstudio.co
              </p>
            </div>

            <div style={{ height: '1px', background: 'rgba(10,10,10,0.08)' }} />

            <div>
              <p
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '11px',
                  fontWeight: 500,
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  color: 'rgba(10,10,10,0.4)',
                  marginBottom: '6px',
                }}
              >
                Location
              </p>
              <p
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '16px',
                  fontWeight: 500,
                  color: '#0A0A0A',
                  letterSpacing: '-0.01em',
                }}
              >
                Global
              </p>
            </div>

            <div style={{ height: '1px', background: 'rgba(10,10,10,0.08)' }} />

            <p
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '14px',
                lineHeight: 1.7,
                color: 'rgba(10,10,10,0.5)',
                maxWidth: '320px',
              }}
            >
              Open to design projects, brand partnerships, and strategic consulting engagements across Asia and beyond.
            </p>
          </div>
        </div>
      </motion.div>

      {/* ── Footer ── */}
      <div
        style={{
          padding: '32px 48px',
          borderTop: '1px solid rgba(10,10,10,0.08)',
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
