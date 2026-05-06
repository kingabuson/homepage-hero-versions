import React from 'react';
import { motion } from 'framer-motion';

/**
 * Hero 1 — "High-Tech Data Maximalism"
 * Brutalist / Industrial dark theme, intense overlapping grids, glowing nodes
 */
const HeroOne = () => {
  return (
    <section style={styles.section}>
      {/* Intense Grid Background */}
      <div style={styles.gridOverlay}>
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.div
            key={`v-${i}`}
            style={{
              position: 'absolute',
              left: `${(i + 1) * 5}%`,
              top: 0,
              width: '1px',
              height: '100%',
              background: 'linear-gradient(180deg, transparent, rgba(102,204,255,0.15), transparent)',
            }}
            animate={{ y: ['-100%', '100%'] }}
            transition={{ duration: 3 + Math.random() * 4, repeat: Infinity, ease: 'linear' }}
          />
        ))}
        {Array.from({ length: 10 }).map((_, i) => (
          <motion.div
            key={`h-${i}`}
            style={{
              position: 'absolute',
              top: `${(i + 1) * 10}%`,
              left: 0,
              height: '1px',
              width: '100%',
              background: 'rgba(102,204,255,0.05)',
            }}
          />
        ))}
      </div>

      <motion.div
        style={styles.coreGlow}
        animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.3, 0.1] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="container" style={styles.container}>
        <div style={styles.contentWrapper}>
          <motion.div
            style={styles.labelBadge}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            SYSTEM ACTIVE // DEAL DISCOVERY
          </motion.div>

          <motion.h1
            style={styles.headline}
            initial={{ opacity: 0, y: 50, filter: 'blur(10px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            Technology + <br/>
            Human‑in‑the‑Loop <br/>
            <span style={styles.gradientText}>for Deal Discovery</span>
          </motion.h1>

          <div style={styles.dataGrid}>
            {/* Tracking Innovation */}
            <motion.div
              style={styles.dataCard}
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
            >
              <div style={styles.cardTop}>
                <span style={styles.blinkingDot} />
                <h3 style={styles.cardTitle}>TRACKING INNOVATION</h3>
              </div>
              <ul style={styles.list}>
                <li style={styles.listItem}>
                  <span style={styles.bracket}>[</span>
                  <span><strong style={styles.boldText}>7.1M+ companies.</strong> Private companies from unfunded to seed to unicorns</span>
                  <span style={styles.bracket}>]</span>
                </li>
                <li style={styles.listItem}>
                  <span style={styles.bracket}>[</span>
                  <span>Worldwide coverage across <strong style={styles.boldText}>3K+ feeds</strong> &amp; <strong style={styles.boldText}>55.3K+ taxonomies</strong></span>
                  <span style={styles.bracket}>]</span>
                </li>
                <li style={styles.listItem}>
                  <span style={styles.bracket}>[</span>
                  <span><strong style={styles.boldText}>18.3K+ daily additions</strong> &amp; <strong style={styles.boldText}>901M+ domains</strong> scanned</span>
                  <span style={styles.bracket}>]</span>
                </li>
              </ul>
            </motion.div>

            {/* Designed with Precision */}
            <motion.div
              style={styles.dataCard}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
            >
              <div style={styles.cardTop}>
                <span style={styles.blinkingDot} />
                <h3 style={styles.cardTitle}>DESIGNED WITH PRECISION</h3>
              </div>
              <ul style={styles.list}>
                <li style={styles.listItem}>
                  <span style={styles.bracket}>[</span>
                  <span>For <strong style={styles.boldText}>Investors</strong> - VC, PE, IB, Incubators, Angels, Family Offices</span>
                  <span style={styles.bracket}>]</span>
                </li>
                <li style={styles.listItem}>
                  <span style={styles.bracket}>[</span>
                  <span>For <strong style={styles.boldText}>Corporates</strong> - M&amp;A, Innovation, Digital Transformation</span>
                  <span style={styles.bracket}>]</span>
                </li>
                <li style={styles.listItem}>
                  <span style={styles.bracket}>[</span>
                  <span>For <strong style={styles.boldText}>Government Agencies</strong>, Industry Bodies, Universities</span>
                  <span style={styles.bracket}>]</span>
                </li>
              </ul>
            </motion.div>
          </div>

          <motion.div
            style={styles.ctaTerminal}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <span style={styles.prompt}>&gt;_</span>
            <input
              type="email"
              placeholder="Enter Business Email Address..."
              style={styles.terminalInput}
            />
            <button style={styles.terminalBtn}>SCHEDULE DEMO [ENTER]</button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const styles = {
  section: {
    position: 'relative',
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    background: '#050A10', // Deepest industrial black/navy
    overflow: 'hidden',
    padding: '140px 0 100px',
  },
  gridOverlay: {
    position: 'absolute',
    inset: 0,
    pointerEvents: 'none',
  },
  coreGlow: {
    position: 'absolute',
    width: '800px',
    height: '800px',
    background: 'radial-gradient(circle, rgba(0,102,255,0.15) 0%, transparent 60%)',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    pointerEvents: 'none',
  },
  container: {
    position: 'relative',
    zIndex: 2,
    maxWidth: '1280px',
    margin: '0 auto',
    padding: '0 32px',
    width: '100%',
  },
  contentWrapper: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    textAlign: 'center',
  },
  labelBadge: {
    fontFamily: "'Space Grotesk', sans-serif",
    fontSize: '0.8rem',
    fontWeight: 700,
    letterSpacing: '0.15em',
    color: '#66CCFF',
    padding: '6px 16px',
    border: '1px solid rgba(102,204,255,0.3)',
    background: 'rgba(102,204,255,0.05)',
    marginBottom: '32px',
    textTransform: 'uppercase',
  },
  headline: {
    fontFamily: "'Space Grotesk', sans-serif",
    fontSize: '5rem',
    fontWeight: 700,
    color: '#FFFFFF',
    lineHeight: 1.05,
    letterSpacing: '-0.04em',
    marginBottom: '64px',
    textTransform: 'uppercase',
  },
  gradientText: {
    color: 'transparent',
    WebkitTextStroke: '1px #66CCFF',
    textShadow: '0 0 20px rgba(102,204,255,0.2)',
  },
  dataGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '24px',
    width: '100%',
    maxWidth: '1100px',
    marginBottom: '64px',
    textAlign: 'left',
  },
  dataCard: {
    background: 'rgba(10,15,25,0.6)',
    border: '1px solid rgba(102,204,255,0.15)',
    padding: '32px',
    backdropFilter: 'blur(10px)',
    WebkitBackdropFilter: 'blur(10px)',
    position: 'relative',
  },
  cardTop: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    borderBottom: '1px solid rgba(102,204,255,0.2)',
    paddingBottom: '16px',
    marginBottom: '20px',
  },
  blinkingDot: {
    width: '8px',
    height: '8px',
    background: '#66CCFF',
    boxShadow: '0 0 10px #66CCFF',
    animation: 'blink 2s infinite',
  },
  cardTitle: {
    fontFamily: "'Space Grotesk', sans-serif",
    fontSize: '1.2rem',
    fontWeight: 700,
    color: '#FFFFFF',
    letterSpacing: '0.1em',
  },
  list: {
    listStyle: 'none',
    padding: 0,
    margin: 0,
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
  },
  listItem: {
    display: 'flex',
    gap: '12px',
    fontFamily: "'Plus Jakarta Sans', sans-serif",
    fontSize: '0.95rem',
    fontWeight: 400,
    color: 'rgba(255,255,255,0.7)',
    lineHeight: 1.6,
  },
  bracket: {
    color: '#66CCFF',
    fontFamily: "'Space Grotesk', sans-serif",
    opacity: 0.5,
  },
  boldText: {
    color: '#FFFFFF',
    fontWeight: 700,
  },
  ctaTerminal: {
    display: 'flex',
    alignItems: 'center',
    background: '#000000',
    border: '1px solid rgba(102,204,255,0.3)',
    padding: '8px 8px 8px 24px',
    width: '100%',
    maxWidth: '600px',
    boxShadow: '0 0 30px rgba(0,102,255,0.1)',
  },
  prompt: {
    fontFamily: "'Space Grotesk', sans-serif",
    color: '#66CCFF',
    fontSize: '1.2rem',
    fontWeight: 700,
    marginRight: '12px',
  },
  terminalInput: {
    flex: 1,
    background: 'transparent',
    border: 'none',
    color: '#FFFFFF',
    fontFamily: "'Space Grotesk', sans-serif",
    fontSize: '1rem',
    outline: 'none',
  },
  terminalBtn: {
    background: '#66CCFF',
    color: '#050A10',
    border: 'none',
    padding: '16px 24px',
    fontFamily: "'Space Grotesk', sans-serif",
    fontSize: '0.9rem',
    fontWeight: 700,
    letterSpacing: '0.05em',
    cursor: 'pointer',
    transition: 'all 0.2s',
  },
};

// Inject simple keyframes for blink
if (typeof document !== 'undefined') {
  const style = document.createElement('style');
  style.innerHTML = `
    @keyframes blink {
      0%, 100% { opacity: 1; }
      50% { opacity: 0.2; }
    }
  `;
  document.head.appendChild(style);
}

export default HeroOne;
