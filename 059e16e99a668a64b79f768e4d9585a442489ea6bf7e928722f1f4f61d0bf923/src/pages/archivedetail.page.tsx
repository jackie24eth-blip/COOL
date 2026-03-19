import React, { useRef, useEffect } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import useArchiveDetailStore from '../stores/archivedetail.store';
import { ARCHIVE_PROJECTS } from '../stores/archive.store';

// ─── Project data (detailed) ──────────────────────────────────────────────────

interface ProjectDetail {
  slug: string;
  title: string;
  category: string;
  year: string;
  heroImage: string;
  background: string;
  concept: string;
  images: string[];
  gridImages: [string, string];
}

const PROJECT_DETAILS: Record<string, ProjectDetail> = {
  'brand-systems': {
    slug: 'brand-systems',
    title: 'Brand Systems',
    category: 'Identity',
    year: '2024',
    heroImage: 'https://images.unsplash.com/photo-1761044593489-36b3ddd2ef3f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1600',
    background: 'A multi-touchpoint brand system built for a new-generation creative consultancy. The challenge was to design a visual language that scales from business card to billboard without losing its edge.',
    concept: 'Anchored in tension between legibility and disruption. A modular typographic system allows infinite variation while maintaining coherent identity. Color deployed as information architecture, not decoration.',
    images: [
      'https://images.unsplash.com/photo-1760037028636-6f42428aeeee?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200',
      'https://images.unsplash.com/photo-1760037034804-2dce280659e2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200',
      'https://images.unsplash.com/photo-1760037034572-24141225b295?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200',
    ],
    gridImages: [
      'https://images.unsplash.com/photo-1760037034697-eee0b07ae072?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
      'https://images.unsplash.com/photo-1760037028517-e5cc6e3ebd3e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
    ],
  },
  'ai-interfaces': {
    slug: 'ai-interfaces',
    title: 'AI Interfaces',
    category: 'Product',
    year: '2024',
    heroImage: 'https://images.unsplash.com/photo-1770169272345-9636d5ef2681?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1600',
    background: 'Designing the interface layer between human intent and machine intelligence. A product design project for an AI-native tool used by 40,000 operators globally.',
    concept: 'Interfaces that disappear. The design goal was radical reduction — remove everything until only the essential interaction remains. Typography becomes navigation. Space becomes signal.',
    images: [
      'https://images.unsplash.com/photo-1759956445479-ab537a9b2f12?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200',
      'https://images.unsplash.com/photo-1752079683283-fcf7b06ef0bc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200',
      'https://images.unsplash.com/photo-1682490186680-d249839dbd67?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200',
    ],
    gridImages: [
      'https://images.unsplash.com/photo-1623611659605-d47efc841c0b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
      'https://images.unsplash.com/photo-1770169272345-9636d5ef2681?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
    ],
  },
  'editorial-series': {
    slug: 'editorial-series',
    title: 'Editorial Series',
    category: 'Photography',
    year: '2023',
    heroImage: 'https://images.unsplash.com/photo-1564518160120-94178fcdf5d4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1600',
    background: 'A 16-issue editorial photography series commissioned by a Taipei-based culture publication. Shot across 8 cities, documenting the intersection of fashion, architecture, and daily life.',
    concept: 'The series finds the tension between public space and private gesture. Each image frames a small act of individuality against the overwhelm of the built environment.',
    images: [
      'https://images.unsplash.com/photo-1771591227117-0726b777828e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200',
      'https://images.unsplash.com/photo-1759763920949-6ad8baaad373?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200',
      'https://images.unsplash.com/photo-1762395500039-213dff6f8395?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200',
    ],
    gridImages: [
      'https://images.unsplash.com/photo-1732128105841-6800f407380a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
      'https://images.unsplash.com/photo-1759532338598-679140538775?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
    ],
  },
  'crypto-visual': {
    slug: 'crypto-visual',
    title: 'Crypto Visual',
    category: 'Brand',
    year: '2023',
    heroImage: 'https://images.unsplash.com/photo-1644925801116-fc0383792016?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1600',
    background: 'Visual identity and campaign design for a DeFi protocol launching a new primitive. The brief: make complexity feel inevitable, not overwhelming.',
    concept: 'Numbers as texture. Grids as emotion. The visual language borrows from financial instruments — dense, technical, precise — then breaks them at carefully chosen moments.',
    images: [
      'https://images.unsplash.com/photo-1738923662785-198183bd6a9a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200',
      'https://images.unsplash.com/photo-1744473119469-905016183836?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200',
      'https://images.unsplash.com/photo-1642388813992-f12b04ba3db0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200',
    ],
    gridImages: [
      'https://images.unsplash.com/photo-1644925801116-fc0383792016?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
      'https://images.unsplash.com/photo-1738923662785-198183bd6a9a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
    ],
  },
  'urban-fragments': {
    slug: 'urban-fragments',
    title: 'Urban Fragments',
    category: 'Photography',
    year: '2022',
    heroImage: 'https://images.unsplash.com/photo-1683318854956-e0271a2be82d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1600',
    background: 'A long-form documentary photography project examining what cities reveal when you remove the humans — the residue of daily life, the texture of infrastructure.',
    concept: 'Architecture as autobiography. Every surface records the events it has witnessed. This project attempts to listen to those surfaces.',
    images: [
      'https://images.unsplash.com/photo-1683318854827-39c8b3f5060f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200',
      'https://images.unsplash.com/photo-1683318854628-a185b5c5a1c0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200',
      'https://images.unsplash.com/photo-1683318854862-061953bf2ab0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200',
    ],
    gridImages: [
      'https://images.unsplash.com/photo-1683318854213-894aa2ec5855?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
      'https://images.unsplash.com/photo-1683318854956-e0271a2be82d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
    ],
  },
  'motion-identity': {
    slug: 'motion-identity',
    title: 'Motion Identity',
    category: 'Design',
    year: '2022',
    heroImage: 'https://images.unsplash.com/photo-1760037028636-6f42428aeeee?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1600',
    background: 'Motion brand system for a streaming platform. Moving from static identity to time-based expression — how does a brand behave when it breathes?',
    concept: 'Identity as choreography. Each animation is driven by a core easing principle: everything starts slow, ends fast. Mirrors the act of focusing.',
    images: [
      'https://images.unsplash.com/photo-1761044593489-36b3ddd2ef3f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200',
      'https://images.unsplash.com/photo-1760037034572-24141225b295?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200',
      'https://images.unsplash.com/photo-1760037034697-eee0b07ae072?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200',
    ],
    gridImages: [
      'https://images.unsplash.com/photo-1760037028517-e5cc6e3ebd3e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
      'https://images.unsplash.com/photo-1760037034804-2dce280659e2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
    ],
  },
};

const WIPE_EASE: [number, number, number, number] = [0.76, 0, 0.24, 1];

// ─── Wipe reveal image ────────────────────────────────────────────────────────

function WipeRevealImage({ src, alt }: { src: string; alt: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-15%' });

  return (
    <div ref={ref} style={{ width: '100%', overflow: 'hidden', position: 'relative' }}>
      <motion.div
        initial={{ clipPath: 'inset(100% 0 0 0)' }}
        animate={isInView ? { clipPath: 'inset(0% 0 0 0)' } : { clipPath: 'inset(100% 0 0 0)' }}
        transition={{ duration: 0.9, ease: WIPE_EASE }}
        style={{ width: '100%' }}
      >
        <img
          src={src}
          alt={alt}
          draggable={false}
          style={{ width: '100%', height: 'auto', display: 'block', objectFit: 'cover' }}
        />
      </motion.div>
    </div>
  );
}

// ─── Section heading with slide-up ────────────────────────────────────────────

function SectionHeading({ index, text }: { index: number; text: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-10%' });

  return (
    <div ref={ref} style={{ display: 'flex', alignItems: 'flex-start', gap: '24px', marginBottom: '32px' }}>
      <span
        style={{
          fontFamily: 'Inter, sans-serif',
          fontSize: '12px',
          fontWeight: 500,
          letterSpacing: '0.1em',
          color: 'rgba(10,10,10,0.35)',
          marginTop: '3px',
          flexShrink: 0,
        }}
      >
        /{index}
      </span>
      <motion.h2
        initial={{ y: 30, opacity: 0 }}
        animate={isInView ? { y: 0, opacity: 1 } : { y: 30, opacity: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        style={{
          fontFamily: 'Inter, sans-serif',
          fontSize: 'clamp(22px, 2.5vw, 34px)',
          fontWeight: 700,
          letterSpacing: '-0.02em',
          color: '#0A0A0A',
          lineHeight: 1.2,
        }}
      >
        {text}
      </motion.h2>
    </div>
  );
}

// ─── Scrolling marquee ────────────────────────────────────────────────────────

function NextProjectMarquee({ onClick }: { onClick: () => void }) {
  const text = 'Next Project. → ';
  const repeated = text.repeat(8);

  return (
    <div
      onClick={onClick}
      style={{
        overflow: 'hidden',
        cursor: 'pointer',
        borderTop: '1px solid rgba(10,10,10,0.1)',
        borderBottom: '1px solid rgba(10,10,10,0.1)',
        padding: '20px 0',
        userSelect: 'none',
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget.querySelector('.marquee-track') as HTMLElement;
        if (el) el.style.animationPlayState = 'paused';
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget.querySelector('.marquee-track') as HTMLElement;
        if (el) el.style.animationPlayState = 'running';
      }}
    >
      <div
        className="marquee-track"
        style={{
          display: 'inline-block',
          whiteSpace: 'nowrap',
          animation: 'marquee-scroll 12s linear infinite',
          fontFamily: "'Bebas Neue', 'Anton', Impact, sans-serif",
          fontSize: 'clamp(48px, 6vw, 80px)',
          fontWeight: 900,
          letterSpacing: '-0.01em',
          color: '#0A0A0A',
          lineHeight: 1,
        }}
      >
        {repeated}
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function ArchiveDetailPage() {
  const { currentSlug, initFromParams } = useArchiveDetailStore();

  useEffect(() => {
    initFromParams();
  }, [initFromParams]);

  const project = PROJECT_DETAILS[currentSlug] ?? PROJECT_DETAILS['brand-systems'];
  const allProjects = ARCHIVE_PROJECTS;
  const currentIndex = allProjects.findIndex((p) => p.slug === currentSlug);
  const nextProject = allProjects[(currentIndex + 1) % allProjects.length];

  // Hero parallax
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, -60]);

  return (
    <div
      className="antialiased"
      style={{
        background: '#FFFFFF',
        fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif',
        minHeight: '100vh',
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Inter:wght@300;400;500;600;700&display=swap');
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { display: none; }
        @keyframes marquee-scroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>

      {/* Fixed Nav */}
      <header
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
          onClick={() => window.App.transitionTo('archive')}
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
          }}
          onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = '#0A0A0A')}
          onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = 'rgba(10,10,10,0.5)')}
        >
          <ArrowLeft size={14} />
          Archive
        </button>

        <nav style={{ display: 'flex', alignItems: 'center', gap: '40px' }}>
          {['ARCHIVE', 'ABOUT', 'FOOTPRINTS', 'CONTACT'].map((label) => (
            <button
              key={label}
              onClick={() => {
                if (label === 'ARCHIVE') window.App.transitionTo('archive');
                else if (label === 'ABOUT') window.App.transitionTo('about');
                else window.App.transitionTo('index');
              }}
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
              }}
            >
              {label}
            </button>
          ))}
        </nav>
      </header>

      <main style={{ paddingTop: '56px' }}>

        {/* ── Hero image — full width with parallax ── */}
        <div
          ref={heroRef}
          style={{
            position: 'relative',
            width: '100%',
            height: '80vh',
            overflow: 'hidden',
          }}
        >
          <motion.img
            src={project.heroImage}
            alt={project.title}
            draggable={false}
            style={{
              width: '100%',
              height: '115%',
              objectFit: 'cover',
              display: 'block',
              position: 'absolute',
              top: 0,
              left: 0,
              y: heroY,
            }}
          />
        </div>

        {/* ── Project header ── */}
        <div
          style={{
            padding: '56px 48px 64px',
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            borderBottom: '1px solid rgba(10,10,10,0.1)',
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '12px', fontWeight: 500, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgba(10,10,10,0.4)', marginBottom: '12px' }}>
              {project.category}
            </p>
            <h1
              style={{
                fontFamily: "'Bebas Neue', 'Anton', Impact, sans-serif",
                fontSize: 'clamp(56px, 7vw, 100px)',
                fontWeight: 900,
                letterSpacing: '-0.02em',
                lineHeight: 0.9,
                color: '#0A0A0A',
              }}
            >
              {project.title}
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            style={{ textAlign: 'right', marginTop: '8px' }}
          >
            <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '14px', color: 'rgba(10,10,10,0.4)', letterSpacing: '0.04em' }}>
              {project.year}
            </span>
          </motion.div>
        </div>

        {/* ── Section /1 — Background ── */}
        <div style={{ padding: '72px 48px' }}>
          <SectionHeading index={1} text="Background" />
          <div style={{ maxWidth: '640px', marginLeft: '36px' }}>
            <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '18px', lineHeight: 1.75, color: 'rgba(10,10,10,0.7)', letterSpacing: '-0.005em' }}>
              {project.background}
            </p>
          </div>
        </div>

        {/* ── First wipe image ── */}
        <div style={{ padding: '0 48px 72px' }}>
          <WipeRevealImage src={project.images[0]} alt={`${project.title} — detail 1`} />
        </div>

        {/* ── Section /2 — Concept + 2-col images ── */}
        <div style={{ padding: '0 48px 72px' }}>
          <SectionHeading index={2} text="Concept" />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '48px', alignItems: 'start' }}>
            <div style={{ marginLeft: '36px' }}>
              <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '18px', lineHeight: 1.75, color: 'rgba(10,10,10,0.7)', letterSpacing: '-0.005em' }}>
                {project.concept}
              </p>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              {project.gridImages.map((img, i) => (
                <WipeRevealImage key={i} src={img} alt={`${project.title} — concept ${i + 1}`} />
              ))}
            </div>
          </div>
        </div>

        {/* ── Section /3 — Visuals ── */}
        <div style={{ padding: '0 48px 72px' }}>
          <SectionHeading index={3} text="Visuals" />
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', marginLeft: '0' }}>
            {project.images.slice(1).map((img, i) => (
              <WipeRevealImage key={i} src={img} alt={`${project.title} — visual ${i + 2}`} />
            ))}
          </div>
        </div>

        {/* ── Next Project Marquee ── */}
        <div style={{ marginTop: '80px' }}>
          <NextProjectMarquee onClick={() => window.App.transitionTo('archivedetail', { slug: nextProject.slug })} />

          {/* Next project preview */}
          <div
            style={{
              position: 'relative',
              overflow: 'hidden',
              cursor: 'pointer',
            }}
            onClick={() => window.App.transitionTo('archivedetail', { slug: nextProject.slug })}
            onMouseEnter={(e) => {
              const img = e.currentTarget.querySelector('img') as HTMLElement;
              if (img) img.style.transform = 'scale(1.02)';
            }}
            onMouseLeave={(e) => {
              const img = e.currentTarget.querySelector('img') as HTMLElement;
              if (img) img.style.transform = 'scale(1)';
            }}
          >
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: '-5%' }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
            >
              <div style={{ position: 'relative' }}>
                <img
                  src={nextProject.image}
                  alt={nextProject.title}
                  draggable={false}
                  style={{
                    width: '100%',
                    height: '60vh',
                    objectFit: 'cover',
                    display: 'block',
                    transition: 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
                  }}
                />
                {/* Overlay */}
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'rgba(0,0,0,0.3)',
                    display: 'flex',
                    alignItems: 'flex-end',
                    padding: '48px',
                  }}
                >
                  <div>
                    <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '12px', fontWeight: 500, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.6)', marginBottom: '8px' }}>
                      {nextProject.category}
                    </p>
                    <h3
                      style={{
                        fontFamily: "'Bebas Neue', 'Anton', Impact, sans-serif",
                        fontSize: 'clamp(40px, 5vw, 72px)',
                        fontWeight: 900,
                        letterSpacing: '-0.02em',
                        color: '#FFFFFF',
                        lineHeight: 0.9,
                      }}
                    >
                      {nextProject.title}
                    </h3>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </main>
    </div>
  );
}
