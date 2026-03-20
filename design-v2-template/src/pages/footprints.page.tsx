import React from 'react';
import { motion } from 'framer-motion';
import {
  ComposableMap,
  Geographies,
  Geography,
  Marker,
} from 'react-simple-maps';
import useFootprintsStore from '../stores/footprints.store';

const GEO_URL = 'https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json';

const NAV_ITEMS = [
  { label: 'ABOUT',      page: 'about'      },
  { label: 'FOOTPRINTS', page: 'footprints' },
  { label: 'SERVICES',   page: 'services'   },
  { label: 'CONTACT',    page: 'contact'    },
];

export default function FootprintsPage() {
  const { cities, selectedCityId, setSelectedCity } = useFootprintsStore();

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
            const isActive = page === 'footprints';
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
            Footprints
          </div>
        </motion.div>
      </div>

      {/* ── Map ── */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.15 }}
        style={{ padding: '48px 48px 0' }}
      >
        <p
          style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: '11px',
            fontWeight: 500,
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            color: 'rgba(10,10,10,0.45)',
            marginBottom: '24px',
          }}
        >
          {cities.length} cities
        </p>

        <div
          style={{
            width: '100%',
            border: '1px solid rgba(10,10,10,0.1)',
            background: '#FAFAFA',
            marginBottom: '40px',
          }}
        >
          <ComposableMap
            projection="geoNaturalEarth1"
            style={{ width: '100%', height: 'auto' }}
            projectionConfig={{ scale: 140 }}
          >
            <Geographies geography={GEO_URL}>
              {({ geographies }: { geographies: any[] }) =>
                geographies.map((geo) => (
                  <Geography
                    key={geo.rsmKey}
                    geography={geo}
                    style={{
                      default: { fill: '#EFEFEF', stroke: '#FFFFFF', strokeWidth: 0.5, outline: 'none' },
                      hover:   { fill: '#E0E0E0', stroke: '#FFFFFF', strokeWidth: 0.5, outline: 'none' },
                      pressed: { fill: '#EFEFEF', outline: 'none' },
                    }}
                  />
                ))
              }
            </Geographies>
            {cities.map((city) => (
              <Marker
                key={city.id}
                coordinates={city.coordinates as [number, number]}
                onClick={() => {
                  setSelectedCity(city.id);
                  window.App.transitionTo('footprintcity', { city: city.id });
                }}
              >
                <circle
                  r={selectedCityId === city.id ? 5 : 3.5}
                  fill="#9CA3AF"
                  stroke={selectedCityId === city.id ? 'rgba(156,163,175,0.4)' : 'rgba(156,163,175,0.3)'}
                  strokeWidth={selectedCityId === city.id ? 5 : 2}
                  style={{ cursor: 'pointer', transition: 'all 0.2s' }}
                />
              </Marker>
            ))}
          </ComposableMap>
        </div>
      </motion.div>

      {/* ── City cards ── */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.25 }}
        style={{ padding: '0 48px 80px' }}
      >
        <div
          className="flex gap-4 overflow-x-auto pb-2"
          style={{ scrollbarWidth: 'none' }}
        >
          {cities.map((city) => (
            <div
              key={city.id}
              className="flex-shrink-0 cursor-pointer transition-all duration-200"
              style={{
                width: '180px',
                border: selectedCityId === city.id ? '1px solid #0A0A0A' : '1px solid rgba(10,10,10,0.12)',
                background: '#FFFFFF',
                boxShadow: 'var(--shadow-sm)',
              }}
              onClick={() => {
                setSelectedCity(city.id);
                window.App.transitionTo('footprintcity', { city: city.id });
              }}
            >
              <div style={{ height: '110px', overflow: 'hidden' }}>
                <img
                  src={city.image}
                  alt={city.name}
                  className="w-full h-full object-cover"
                  style={{
                    transform: selectedCityId === city.id ? 'scale(1.05)' : 'scale(1)',
                    transition: 'transform 0.4s',
                  }}
                />
              </div>
              <div style={{ padding: '12px' }}>
                <p
                  style={{
                    fontFamily: 'Inter, sans-serif',
                    fontSize: '14px',
                    fontWeight: 600,
                    color: '#0A0A0A',
                    marginBottom: '8px',
                  }}
                >
                  {city.name}
                </p>
                <div className="flex flex-wrap gap-1">
                  {city.tags.map((tag) => (
                    <span
                      key={tag}
                      style={{
                        fontFamily: 'Inter, sans-serif',
                        fontSize: '11px',
                        color: 'rgba(10,10,10,0.55)',
                        border: '1px solid rgba(10,10,10,0.15)',
                        borderRadius: '999px',
                        padding: '1px 8px',
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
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
