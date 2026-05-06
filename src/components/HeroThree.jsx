import React, { useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';

/**
 * Hero 3 — "Vibrant Spatial Glassmorphism"
 * Fluid gradient mesh, heavy glassmorphism, animating background spheres
 */
const HeroThree = () => {
  const controls = useAnimation();

  useEffect(() => {
    controls.start({
      backgroundPosition: ['0% 0%', '100% 100%', '0% 100%', '100% 0%', '0% 0%'],
      transition: { duration: 20, repeat: Infinity, ease: 'linear' },
    });
  }, [controls]);

  return (
    <section style={styles.section}>
      {/* Animated Gradient Mesh Background */}
      <motion.div
        style={styles.gradientMesh}
        animate={controls}
      />

      {/* Floating Noise Texture */}
      <div style={styles.noiseOverlay} />

      {/* Animating Background Elements (Spheres) */}
      <motion.div 
        style={{ ...styles.sphere, ...styles.sphere1 }}
        animate={{ y: [0, -40, 0], x: [0, 20, 0], rotate: [0, 90, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div 
        style={{ ...styles.sphere, ...styles.sphere2 }}
        animate={{ y: [0, 60, 0], x: [0, -30, 0], scale: [1, 1.2, 1] }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      />
      <motion.div 
        style={{ ...styles.sphere, ...styles.sphere3 }}
        animate={{ y: [0, -30, 0], scale: [1, 0.8, 1] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      />

      <div className="container" style={styles.container}>
        {/* Centered layout */}
        <div style={styles.centeredWrapper}>
          
          <motion.div
            style={styles.textContent}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, type: 'spring', bounce: 0.4 }}
          >
            <h1 style={styles.headline}>
              Technology + Human-in-the-Loop<br />
              for <span style={styles.headlineHighlight}>Deal Discovery</span>
            </h1>
            
            <div style={styles.ctaWrapper}>
              <div style={styles.ctaGlass}>
                <input
                  type="email"
                  placeholder="Business Email Address"
                  style={styles.emailInput}
                />
                <motion.button 
                  style={styles.ctaBtn}
                  whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(255,255,255,0.4)' }}
                  whileTap={{ scale: 0.95 }}
                >
                  Schedule a Demo
                </motion.button>
              </div>
            </div>
          </motion.div>

          <motion.div
            style={styles.glassCard}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            whileHover={{ y: -5, boxShadow: '0 40px 80px rgba(0,0,0,0.4)' }}
          >
            <div style={styles.cardGlow} />
            <h3 style={styles.cardTitle}>Tracking Innovation</h3>
            <ul style={styles.list}>
              <li style={styles.listItem}>
                <div style={styles.iconBox}>✦</div>
                <div><strong>7.1M+ companies.</strong> Private companies from unfunded to seed to unicorns</div>
              </li>
              <li style={styles.listItem}>
                <div style={styles.iconBox}>✦</div>
                <div>Worldwide coverage across <strong>3K+ feeds</strong> &amp; <strong>55.3K+ taxonomies</strong></div>
              </li>
              <li style={styles.listItem}>
                <div style={styles.iconBox}>✦</div>
                <div><strong>18.3K+ daily additions</strong> &amp; <strong>901M+ domains</strong> scanned</div>
              </li>
            </ul>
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
    overflow: 'hidden',
    background: '#0a1930',
    padding: '120px 0',
  },
  gradientMesh: {
    position: 'absolute',
    inset: '-50%',
    width: '200%',
    height: '200%',
    background: `
      radial-gradient(circle at 50% 50%, rgba(26, 115, 232, 0.6) 0%, transparent 50%),
      radial-gradient(circle at 80% 20%, rgba(102, 204, 255, 0.4) 0%, transparent 40%),
      radial-gradient(circle at 20% 80%, rgba(0, 51, 102, 0.8) 0%, transparent 50%)
    `,
    backgroundSize: '150% 150%',
    filter: 'blur(60px)',
    zIndex: 0,
  },
  noiseOverlay: {
    position: 'absolute',
    inset: 0,
    backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")',
    opacity: 0.05,
    mixBlendMode: 'overlay',
    zIndex: 1,
    pointerEvents: 'none',
  },
  // Animating Background Elements
  sphere: {
    position: 'absolute',
    borderRadius: '50%',
    background: 'linear-gradient(135deg, rgba(255,255,255,0.4) 0%, rgba(255,255,255,0.05) 100%)',
    backdropFilter: 'blur(10px)',
    WebkitBackdropFilter: 'blur(10px)',
    border: '1px solid rgba(255,255,255,0.3)',
    boxShadow: '0 20px 40px rgba(0,0,0,0.2), inset 0 0 40px rgba(255,255,255,0.2)',
    zIndex: 1,
  },
  sphere1: {
    width: '300px',
    height: '300px',
    top: '10%',
    right: '15%',
  },
  sphere2: {
    width: '200px',
    height: '200px',
    bottom: '15%',
    left: '10%',
    background: 'linear-gradient(135deg, rgba(102,204,255,0.4) 0%, rgba(26,115,232,0.1) 100%)',
  },
  sphere3: {
    width: '120px',
    height: '120px',
    top: '40%',
    left: '20%',
  },
  container: {
    position: 'relative',
    zIndex: 2,
    maxWidth: '1000px', // Narrower for centered layout
    width: '100%',
    margin: '0 auto',
    padding: '0 24px',
  },
  centeredWrapper: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '60px',
    textAlign: 'center',
  },
  textContent: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },
  headline: {
    fontFamily: "'Syne', sans-serif",
    fontSize: '4.5rem',
    fontWeight: 800,
    color: '#FFFFFF',
    lineHeight: 1.1,
    letterSpacing: '-0.02em',
    marginBottom: '40px',
    textShadow: '0 10px 30px rgba(0,0,0,0.3)',
  },
  headlineHighlight: {
    color: 'transparent',
    WebkitTextStroke: '2px rgba(255,255,255,0.9)',
    background: 'linear-gradient(135deg, #fff 0%, #66CCFF 100%)',
    WebkitBackgroundClip: 'text',
    backgroundClip: 'text',
  },
  ctaWrapper: {
    marginTop: '10px',
  },
  ctaGlass: {
    display: 'flex',
    alignItems: 'center',
    background: 'rgba(255, 255, 255, 0.1)',
    backdropFilter: 'blur(20px)',
    WebkitBackdropFilter: 'blur(20px)',
    border: '1px solid rgba(255, 255, 255, 0.2)',
    borderRadius: '100px',
    padding: '8px',
    width: '100%',
    maxWidth: '500px',
    boxShadow: '0 20px 40px rgba(0,0,0,0.2)',
  },
  emailInput: {
    flex: 1,
    background: 'transparent',
    border: 'none',
    padding: '16px 24px',
    color: '#FFFFFF',
    fontFamily: "'Plus Jakarta Sans', sans-serif",
    fontSize: '1rem',
    outline: 'none',
  },
  ctaBtn: {
    background: '#FFFFFF',
    color: '#1a73e8',
    border: 'none',
    padding: '16px 32px',
    borderRadius: '100px',
    fontFamily: "'Plus Jakarta Sans', sans-serif",
    fontSize: '0.95rem',
    fontWeight: 700,
    cursor: 'pointer',
    whiteSpace: 'nowrap',
  },
  glassCard: {
    background: 'rgba(255, 255, 255, 0.05)',
    backdropFilter: 'blur(30px)',
    WebkitBackdropFilter: 'blur(30px)',
    border: '1px solid rgba(255, 255, 255, 0.15)',
    borderTop: '1px solid rgba(255, 255, 255, 0.3)',
    borderLeft: '1px solid rgba(255, 255, 255, 0.3)',
    borderRadius: '24px',
    padding: '40px',
    boxShadow: '0 20px 40px rgba(0,0,0,0.2), inset 0 0 0 1px rgba(255,255,255,0.05)',
    position: 'relative',
    overflow: 'hidden',
    width: '100%',
    maxWidth: '700px', // Limit width for readability
    textAlign: 'left',
  },
  cardGlow: {
    position: 'absolute',
    top: '-50%',
    left: '-50%',
    width: '200%',
    height: '200%',
    background: 'radial-gradient(circle at 50% 0%, rgba(255,255,255,0.15) 0%, transparent 60%)',
    pointerEvents: 'none',
  },
  cardTitle: {
    fontFamily: "'Syne', sans-serif",
    fontSize: '1.5rem',
    fontWeight: 700,
    color: '#FFFFFF',
    marginBottom: '24px',
    letterSpacing: '-0.01em',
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
    gap: '16px',
    fontFamily: "'Plus Jakarta Sans', sans-serif",
    fontSize: '1.05rem',
    color: 'rgba(255,255,255,0.85)',
    lineHeight: 1.6,
  },
  iconBox: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '32px',
    height: '32px',
    background: 'rgba(255,255,255,0.1)',
    borderRadius: '8px',
    color: '#66CCFF',
    flexShrink: 0,
    fontSize: '0.8rem',
  },
};

export default HeroThree;
