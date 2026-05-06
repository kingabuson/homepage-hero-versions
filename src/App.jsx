import React from 'react';
import HeroOne from './components/HeroOne';
import HeroTwo from './components/HeroTwo';
import HeroThree from './components/HeroThree';
import HeroFour from './components/HeroFour';
import HeroFive from './components/HeroFive';
import SectionSeparator from './components/SectionSeparator';

function App() {
  return (
    <div style={{ overflowX: 'hidden' }}>
      {/* Navigation Header */}
      <nav style={styles.nav}>
        <div style={styles.navInner}>
          <div style={styles.navLogo}>
            <span style={styles.navLogoMark}>T</span>
            <span style={styles.navLogoText}>tracxn</span>
            <span style={styles.navBadge}>Hero Showcase</span>
          </div>
          <div style={styles.navLinks}>
            {['V1', 'V2', 'V3', 'V4', 'V5'].map((label, i) => (
              <a
                key={i}
                href={`#hero-${i + 1}`}
                style={styles.navLink}
              >
                {label}
              </a>
            ))}
          </div>
        </div>
      </nav>

      {/* Hero 1: Deep Navy */}
      <div id="hero-1">
        <SectionSeparator number="01" label="DEEP NAVY" />
        <HeroOne />
      </div>

      {/* Hero 2: Clean Editorial */}
      <div id="hero-2">
        <SectionSeparator number="02" label="CLEAN EDITORIAL" />
        <HeroTwo />
      </div>

      {/* Hero 3: Electric Gradient */}
      <div id="hero-3">
        <SectionSeparator number="03" label="ELECTRIC GRADIENT" />
        <HeroThree />
      </div>

      {/* Hero 4: Soft Light */}
      <div id="hero-4">
        <SectionSeparator number="04" label="SOFT LIGHT" />
        <HeroFour />
      </div>

      {/* Hero 5: Split Horizon */}
      <div id="hero-5">
        <SectionSeparator number="05" label="SPLIT HORIZON" />
        <HeroFive />
      </div>
    </div>
  );
}

const styles = {
  nav: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 1000,
    background: 'rgba(255,255,255,0.85)',
    backdropFilter: 'blur(12px)',
    WebkitBackdropFilter: 'blur(12px)',
    borderBottom: '1px solid rgba(0,0,0,0.06)',
  },
  navInner: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 24px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: '60px',
  },
  navLogo: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  navLogoMark: {
    width: '28px',
    height: '28px',
    borderRadius: '6px',
    background: 'linear-gradient(135deg, #003366, #1a73e8)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontFamily: "'PT Serif', serif",
    fontSize: '0.9rem',
    fontWeight: 700,
    color: '#FFFFFF',
  },
  navLogoText: {
    fontFamily: "'Roboto', sans-serif",
    fontSize: '1.1rem',
    fontWeight: 500,
    color: '#1a1a1a',
    letterSpacing: '0.03em',
  },
  navBadge: {
    marginLeft: '8px',
    padding: '3px 10px',
    borderRadius: '100px',
    background: '#e8f4fd',
    fontFamily: "'Roboto', sans-serif",
    fontSize: '0.65rem',
    fontWeight: 600,
    color: '#003366',
    letterSpacing: '0.05em',
    textTransform: 'uppercase',
  },
  navLinks: {
    display: 'flex',
    gap: '4px',
  },
  navLink: {
    padding: '6px 16px',
    borderRadius: '6px',
    fontFamily: "'Roboto', sans-serif",
    fontSize: '0.8rem',
    fontWeight: 600,
    color: '#003366',
    textDecoration: 'none',
    transition: 'all 0.2s ease',
    letterSpacing: '0.05em',
  },
};

export default App;
