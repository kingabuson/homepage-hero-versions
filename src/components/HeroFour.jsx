import React from 'react';
import { motion } from 'framer-motion';

/**
 * Hero 4 — "Organic / Soft Tactile"
 * Soft pastel palette, organic shapes.
 * Right side: Soft Tactile Testimonial Card
 */
const HeroFour = () => {
  return (
    <section style={styles.section}>
      {/* Organic Background Blobs */}
      <motion.div
        style={{ ...styles.blob, ...styles.blob1 }}
        animate={{
          scale: [1, 1.1, 1],
          rotate: [0, 90, 0],
          borderRadius: ['60% 40% 30% 70%/60% 30% 70% 40%', '30% 60% 70% 40%/50% 60% 30% 60%', '60% 40% 30% 70%/60% 30% 70% 40%'],
        }}
        transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        style={{ ...styles.blob, ...styles.blob2 }}
        animate={{
          scale: [1, 1.2, 1],
          rotate: [0, -90, 0],
          borderRadius: ['40% 60% 70% 30%/40% 50% 60% 50%', '60% 40% 30% 70%/60% 30% 70% 40%', '40% 60% 70% 30%/40% 50% 60% 50%'],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="container" style={styles.container}>
        {/* Pill Badge */}
        <motion.div
          style={styles.pill}
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, type: 'spring', bounce: 0.5 }}
        >
          <span style={styles.pillDot} />
          Discover Your Next Deal
        </motion.div>

        {/* Soft Headline */}
        <motion.h1
          style={styles.headline}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, type: 'spring', bounce: 0.3, delay: 0.1 }}
        >
          Technology + Human‑in‑the‑Loop <br />
          <span style={styles.headlineSoft}>for Deal Discovery</span>
        </motion.h1>

        {/* Floating Tactile Cards */}
        <div style={styles.cardsGrid}>
          {/* Tracking Innovation */}
          <motion.div
            style={styles.tactileCard}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, type: 'spring', bounce: 0.4, delay: 0.3 }}
            whileHover={{ y: -8, scale: 1.02 }}
          >
            <div style={styles.cardHeader}>
              <div style={{ ...styles.iconCircle, background: '#E3F2FD', color: '#1976D2' }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
              </div>
              <h3 style={styles.cardTitle}>Tracking Innovation</h3>
            </div>
            <ul style={styles.list}>
              <li style={styles.listItem}>
                <span style={styles.bullet} />
                <span><strong>7.1M+ companies.</strong> Private companies from unfunded to seed to unicorns</span>
              </li>
              <li style={styles.listItem}>
                <span style={styles.bullet} />
                <span>Worldwide coverage across <strong>3K+ feeds</strong> &amp; <strong>55.3K+ taxonomies</strong></span>
              </li>
              <li style={styles.listItem}>
                <span style={styles.bullet} />
                <span><strong>18.3K+ daily additions</strong> &amp; <strong>901M+ domains</strong> scanned</span>
              </li>
            </ul>
          </motion.div>

          {/* Testimonial Tactile Card (Replacing Designed with Precision) */}
          <motion.div
            style={styles.testimonialCard}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, type: 'spring', bounce: 0.4, delay: 0.4 }}
            whileHover={{ y: -8, scale: 1.02 }}
          >
            <div style={styles.quoteMark}>"</div>
            <p style={styles.testimonialText}>
              Tracxn has completely transformed how our team discovers and evaluates early-stage startups. The human-in-the-loop accuracy is unmatched.
            </p>
            <div style={styles.testimonialAuthor}>
              <div style={styles.authorAvatar} />
              <div>
                <div style={styles.authorName}>Sarah Jenkins</div>
                <div style={styles.authorTitle}>Partner, Global Ventures</div>
              </div>
            </div>
            
            <div style={styles.trustMetrics}>
              <div style={styles.metric}>
                <span style={styles.metricNumber}>1000+</span>
                <span style={styles.metricLabel}>Global Customers</span>
              </div>
              <div style={styles.metricDivider} />
              <div style={styles.metric}>
                <span style={styles.metricNumber}>50+</span>
                <span style={styles.metricLabel}>Countries</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Playful CTA */}
        <motion.div
          style={styles.ctaContainer}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, type: 'spring', bounce: 0.5, delay: 0.6 }}
        >
          <div style={styles.ctaInputWrapper}>
            <input
              type="email"
              placeholder="Business Email Address"
              style={styles.emailInput}
            />
            <motion.button
              style={styles.ctaBtn}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Schedule a Demo
            </motion.button>
          </div>
        </motion.div>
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
    background: '#FAFAFA',
    overflow: 'hidden',
    padding: '140px 0 100px',
  },
  blob: {
    position: 'absolute',
    filter: 'blur(40px)',
    opacity: 0.6,
    zIndex: 0,
  },
  blob1: {
    width: '600px',
    height: '600px',
    background: 'linear-gradient(135deg, #E3F2FD 0%, #BBDEFB 100%)',
    top: '-10%',
    right: '-10%',
  },
  blob2: {
    width: '500px',
    height: '500px',
    background: 'linear-gradient(135deg, #F3E5F5 0%, #E1BEE7 100%)',
    bottom: '-10%',
    left: '-5%',
  },
  container: {
    position: 'relative',
    zIndex: 2,
    maxWidth: '1100px',
    margin: '0 auto',
    padding: '0 24px',
    textAlign: 'center',
  },
  pill: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '10px',
    background: '#FFFFFF',
    padding: '10px 24px',
    borderRadius: '100px',
    boxShadow: '0 10px 30px rgba(0,0,0,0.05)',
    fontFamily: "'Plus Jakarta Sans', sans-serif",
    fontSize: '0.9rem',
    fontWeight: 600,
    color: '#333333',
    marginBottom: '32px',
  },
  pillDot: {
    width: '8px',
    height: '8px',
    borderRadius: '50%',
    background: '#4CAF50',
  },
  headline: {
    fontFamily: "'Plus Jakarta Sans', sans-serif",
    fontSize: '4rem',
    fontWeight: 800,
    color: '#1a1a1a',
    lineHeight: 1.15,
    letterSpacing: '-0.03em',
    marginBottom: '60px',
  },
  headlineSoft: {
    color: '#1976D2',
  },
  cardsGrid: {
    display: 'grid',
    gridTemplateColumns: '1.2fr 1fr',
    gap: '40px',
    marginBottom: '60px',
    textAlign: 'left',
  },
  tactileCard: {
    background: '#FFFFFF',
    borderRadius: '32px',
    padding: '40px',
    boxShadow: '0 20px 40px rgba(0,0,0,0.04), 0 1px 3px rgba(0,0,0,0.02)',
    border: '1px solid rgba(0,0,0,0.02)',
  },
  cardHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    marginBottom: '24px',
  },
  iconCircle: {
    width: '48px',
    height: '48px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardTitle: {
    fontFamily: "'Plus Jakarta Sans', sans-serif",
    fontSize: '1.25rem',
    fontWeight: 700,
    color: '#1a1a1a',
    margin: 0,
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
    alignItems: 'flex-start',
    gap: '12px',
    fontFamily: "'Plus Jakarta Sans', sans-serif",
    fontSize: '1.05rem',
    color: '#555555',
    lineHeight: 1.6,
  },
  bullet: {
    width: '6px',
    height: '6px',
    borderRadius: '50%',
    background: '#CCCCCC',
    marginTop: '10px',
    flexShrink: 0,
  },
  testimonialCard: {
    background: 'linear-gradient(135deg, #FFFFFF 0%, #FAFAFA 100%)',
    borderRadius: '32px',
    padding: '40px',
    boxShadow: '0 20px 40px rgba(0,0,0,0.04), 0 1px 3px rgba(0,0,0,0.02)',
    border: '1px solid rgba(0,0,0,0.02)',
    display: 'flex',
    flexDirection: 'column',
    position: 'relative',
  },
  quoteMark: {
    fontFamily: "'Playfair Display', serif",
    fontSize: '6rem',
    color: '#E3F2FD',
    lineHeight: 0.5,
    position: 'absolute',
    top: '40px',
    left: '30px',
  },
  testimonialText: {
    fontFamily: "'Plus Jakarta Sans', sans-serif",
    fontSize: '1.15rem',
    fontWeight: 500,
    color: '#333333',
    lineHeight: 1.6,
    position: 'relative',
    zIndex: 1,
    marginTop: '20px',
    marginBottom: '32px',
    fontStyle: 'italic',
  },
  testimonialAuthor: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    marginBottom: '32px',
  },
  authorAvatar: {
    width: '48px',
    height: '48px',
    borderRadius: '50%',
    background: '#E1BEE7',
  },
  authorName: {
    fontFamily: "'Plus Jakarta Sans', sans-serif",
    fontSize: '1rem',
    fontWeight: 700,
    color: '#1a1a1a',
  },
  authorTitle: {
    fontFamily: "'Plus Jakarta Sans', sans-serif",
    fontSize: '0.85rem',
    color: '#777777',
  },
  trustMetrics: {
    display: 'flex',
    alignItems: 'center',
    gap: '24px',
    borderTop: '1px solid #EEEEEE',
    paddingTop: '24px',
    marginTop: 'auto',
  },
  metric: {
    display: 'flex',
    flexDirection: 'column',
  },
  metricNumber: {
    fontFamily: "'Plus Jakarta Sans', sans-serif",
    fontSize: '1.5rem',
    fontWeight: 800,
    color: '#1976D2',
  },
  metricLabel: {
    fontFamily: "'Plus Jakarta Sans', sans-serif",
    fontSize: '0.8rem',
    color: '#777777',
    fontWeight: 600,
    textTransform: 'uppercase',
  },
  metricDivider: {
    width: '1px',
    height: '30px',
    background: '#EEEEEE',
  },
  ctaContainer: {
    display: 'flex',
    justifyContent: 'center',
  },
  ctaInputWrapper: {
    display: 'flex',
    background: '#FFFFFF',
    padding: '8px',
    borderRadius: '100px',
    boxShadow: '0 20px 40px rgba(0,0,0,0.08)',
    width: '100%',
    maxWidth: '540px',
  },
  emailInput: {
    flex: 1,
    border: 'none',
    background: 'transparent',
    padding: '0 24px',
    fontFamily: "'Plus Jakarta Sans', sans-serif",
    fontSize: '1rem',
    outline: 'none',
    color: '#333',
  },
  ctaBtn: {
    background: '#1a1a1a',
    color: '#FFFFFF',
    border: 'none',
    padding: '18px 36px',
    borderRadius: '100px',
    fontFamily: "'Plus Jakarta Sans', sans-serif",
    fontSize: '1rem',
    fontWeight: 700,
    cursor: 'pointer',
  },
};

export default HeroFour;
