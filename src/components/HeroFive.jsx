import React from 'react';
import { motion } from 'framer-motion';

/**
 * Hero 5 — "Neo-Brutalism / Geometric"
 * Stark borders, solid drop shadows, high contrast, animated marquee
 */
const HeroFive = () => {
  return (
    <section style={styles.section}>
      <div className="container" style={styles.container}>
        
        {/* Main Brutalist Grid */}
        <div style={styles.brutalistGrid}>
          
          {/* Top Header Box */}
          <div style={styles.topBox}>
            <div style={styles.badge}>DATA PLATFORM</div>
            <h1 style={styles.headline}>
              TECHNOLOGY +<br />
              HUMAN-IN-THE-LOOP<br />
              <span style={styles.headlineAccent}>FOR DEAL DISCOVERY</span>
            </h1>
          </div>

          {/* Bottom Left Box */}
          <div style={styles.bottomLeftBox}>
            <h3 style={styles.sectionTitle}>TRACKING INNOVATION</h3>
            <ul style={styles.list}>
              <li style={styles.listItem}>
                <span style={styles.brutalBullet}>→</span>
                <span><strong>7.1M+ companies.</strong> Private companies from unfunded to seed to unicorns</span>
              </li>
              <li style={styles.listItem}>
                <span style={styles.brutalBullet}>→</span>
                <span>Worldwide coverage across <strong>3K+ feeds</strong> &amp; <strong>55.3K+ taxonomies</strong></span>
              </li>
              <li style={styles.listItem}>
                <span style={styles.brutalBullet}>→</span>
                <span><strong>18.3K+ daily additions</strong> &amp; <strong>901M+ domains</strong> scanned</span>
              </li>
            </ul>

            <div style={styles.ctaBox}>
              <input
                type="email"
                placeholder="BUSINESS EMAIL"
                style={styles.emailInput}
              />
              <motion.button 
                style={styles.ctaBtn}
                whileHover={{ x: -2, y: -2, boxShadow: '6px 6px 0px #003366' }}
                whileTap={{ x: 2, y: 2, boxShadow: '0px 0px 0px #003366' }}
              >
                SCHEDULE DEMO
              </motion.button>
            </div>
          </div>

          {/* Bottom Right Box */}
          <div style={styles.bottomRightBox}>
            <div style={styles.marqueeContainer}>
              <motion.div
                style={styles.marqueeInner}
                animate={{ x: [0, -1000] }}
                transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
              >
                <span style={styles.marqueeText}>DESIGNED WITH PRECISION • </span>
                <span style={styles.marqueeText}>DESIGNED WITH PRECISION • </span>
                <span style={styles.marqueeText}>DESIGNED WITH PRECISION • </span>
              </motion.div>
            </div>

            <div style={styles.precisionContent}>
              <ul style={styles.list}>
                <li style={styles.listItem}>
                  <div style={styles.squareBlock} />
                  <div>For <strong>Investors</strong> - VC, PE, IB, Incubators, Angels, Family Offices</div>
                </li>
                <li style={styles.listItem}>
                  <div style={styles.squareBlock} />
                  <div>For <strong>Corporates</strong> - M&amp;A, Innovation, Digital Transformation</div>
                </li>
                <li style={styles.listItem}>
                  <div style={styles.squareBlock} />
                  <div>For <strong>Government Agencies</strong>, Industry Bodies, Universities</div>
                </li>
              </ul>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

const styles = {
  section: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    background: '#EAEAEA', // Light brutalist gray
    padding: '100px 0',
  },
  container: {
    maxWidth: '1300px',
    width: '100%',
    margin: '0 auto',
    padding: '0 24px',
  },
  brutalistGrid: {
    display: 'grid',
    gridTemplateColumns: '1.2fr 1fr',
    gridTemplateRows: 'auto auto',
    gap: '24px',
  },
  topBox: {
    gridColumn: '1 / -1',
    background: '#FFFFFF',
    border: '4px solid #1a1a1a',
    boxShadow: '12px 12px 0px #003366',
    padding: '60px 40px',
  },
  badge: {
    display: 'inline-block',
    background: '#003366',
    color: '#FFFFFF',
    fontFamily: "'Space Grotesk', sans-serif",
    fontSize: '0.9rem',
    fontWeight: 700,
    padding: '8px 16px',
    border: '2px solid #1a1a1a',
    marginBottom: '32px',
  },
  headline: {
    fontFamily: "'Space Grotesk', sans-serif",
    fontSize: 'clamp(3rem, 6vw, 5.5rem)',
    fontWeight: 700,
    color: '#1a1a1a',
    lineHeight: 1.05,
    letterSpacing: '-0.04em',
    textTransform: 'uppercase',
    margin: 0,
  },
  headlineAccent: {
    color: '#003366',
    WebkitTextStroke: '1px #003366',
  },
  bottomLeftBox: {
    background: '#003366',
    border: '4px solid #1a1a1a',
    boxShadow: '12px 12px 0px #1a1a1a',
    padding: '40px',
    color: '#FFFFFF',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
  },
  sectionTitle: {
    fontFamily: "'Space Grotesk', sans-serif",
    fontSize: '1.5rem',
    fontWeight: 700,
    borderBottom: '4px solid #1a1a1a',
    paddingBottom: '16px',
    marginBottom: '24px',
  },
  list: {
    listStyle: 'none',
    padding: 0,
    margin: 0,
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  listItem: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '12px',
    fontFamily: "'Plus Jakarta Sans', sans-serif",
    fontSize: '1.05rem',
    lineHeight: 1.5,
  },
  brutalBullet: {
    fontFamily: "'Space Grotesk', sans-serif",
    fontSize: '1.2rem',
    fontWeight: 700,
  },
  ctaBox: {
    display: 'flex',
    marginTop: '40px',
    border: '4px solid #1a1a1a',
    background: '#FFFFFF',
  },
  emailInput: {
    flex: 1,
    border: 'none',
    background: 'transparent',
    padding: '16px 20px',
    fontFamily: "'Space Grotesk', sans-serif",
    fontSize: '1rem',
    fontWeight: 700,
    outline: 'none',
    color: '#1a1a1a',
  },
  ctaBtn: {
    background: '#66CCFF',
    color: '#1a1a1a',
    border: 'none',
    borderLeft: '4px solid #1a1a1a',
    padding: '16px 32px',
    fontFamily: "'Space Grotesk', sans-serif",
    fontSize: '1rem',
    fontWeight: 700,
    cursor: 'pointer',
    textTransform: 'uppercase',
  },
  bottomRightBox: {
    background: '#66CCFF',
    border: '4px solid #1a1a1a',
    boxShadow: '12px 12px 0px #1a1a1a',
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
  },
  marqueeContainer: {
    background: '#1a1a1a',
    color: '#FFFFFF',
    padding: '16px 0',
    borderBottom: '4px solid #1a1a1a',
    overflow: 'hidden',
    whiteSpace: 'nowrap',
    display: 'flex',
  },
  marqueeInner: {
    display: 'flex',
  },
  marqueeText: {
    fontFamily: "'Space Grotesk', sans-serif",
    fontSize: '1.5rem',
    fontWeight: 700,
    paddingRight: '20px',
  },
  precisionContent: {
    padding: '40px',
    color: '#1a1a1a',
    flex: 1,
  },
  squareBlock: {
    width: '16px',
    height: '16px',
    background: '#1a1a1a',
    marginTop: '6px',
    flexShrink: 0,
  },
};

export default HeroFive;
