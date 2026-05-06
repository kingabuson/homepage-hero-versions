import React from 'react';
import { motion } from 'framer-motion';

/**
 * Hero 2 — "Editorial / Magazine Luxury"
 * Clean, asymmetrical layout, massive typography.
 * Right side: Abstract Dashboard Mockup.
 */
const HeroTwo = () => {
  return (
    <section style={styles.section}>
      {/* Decorative vertical line */}
      <div style={styles.verticalRule} />

      <div className="container" style={styles.container}>
        {/* Top Header */}
        <motion.div
          style={styles.topHeader}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span style={styles.headerLabel}>THE INTELLIGENCE PLATFORM</span>
          <span style={styles.headerYear}>EST. 2013</span>
        </motion.div>

        {/* Massive Headline */}
        <motion.h1
          style={styles.headline}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.2 }}
        >
          <span style={styles.block}>Technology +</span>
          <span style={styles.block}>
            <i style={styles.italic}>Human-in-the-Loop</i>
          </span>
          <span style={styles.block}>for Deal Discovery.</span>
        </motion.h1>

        {/* Lower content section - asymmetrical */}
        <div style={styles.lowerGrid}>
          {/* Left content */}
          <div style={styles.leftContent}>
            <motion.div
              style={styles.ctaBox}
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <input
                type="email"
                placeholder="Business Email Address"
                style={styles.emailInput}
              />
              <button style={styles.ctaBtn}>Schedule a Demo</button>
            </motion.div>

            <motion.div
              style={styles.textColumn}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <h3 style={styles.sectionTitle}>Tracking Innovation</h3>
              <ul style={styles.list}>
                <li style={styles.listItem}>
                  <strong>7.1M+ companies.</strong> Private companies from unfunded to seed to unicorns
                </li>
                <li style={styles.listItem}>
                  Worldwide coverage across <strong>3K+ feeds</strong> &amp; <strong>55.3K+ taxonomies</strong>
                </li>
                <li style={styles.listItem}>
                  <strong>18.3K+ daily additions</strong> &amp; <strong>901M+ domains</strong> scanned
                </li>
              </ul>
            </motion.div>
          </div>

          {/* Right Dashboard Mockup */}
          <motion.div
            style={styles.dashboardMockup}
            initial={{ opacity: 0, x: 50, rotateY: 10 }}
            animate={{ opacity: 1, x: 0, rotateY: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            <div style={styles.dashHeader}>
              <div style={styles.dashDots}>
                <span style={{ ...styles.dashDot, background: '#FF5F56' }} />
                <span style={{ ...styles.dashDot, background: '#FFBD2E' }} />
                <span style={{ ...styles.dashDot, background: '#27C93F' }} />
              </div>
              <div style={styles.dashTitle}>Tracxn Intelligence Terminal</div>
            </div>
            
            <div style={styles.dashBody}>
              {/* Sidebar skeletal */}
              <div style={styles.dashSidebar}>
                <div style={styles.dashItemLong} />
                <div style={styles.dashItemShort} />
                <div style={styles.dashItemShort} />
                <div style={styles.dashItemMedium} />
              </div>

              {/* Main content skeletal */}
              <div style={styles.dashMain}>
                <div style={styles.dashChartRow}>
                  <motion.div 
                    style={styles.dashCard}
                    whileHover={{ y: -5, boxShadow: '0 10px 20px rgba(0,0,0,0.05)' }}
                  >
                    <div style={styles.dashCircle} />
                    <div style={styles.dashLineGroup}>
                      <div style={styles.dashLine} />
                      <div style={styles.dashLine} />
                    </div>
                  </motion.div>
                  <motion.div 
                    style={styles.dashCard}
                    whileHover={{ y: -5, boxShadow: '0 10px 20px rgba(0,0,0,0.05)' }}
                  >
                    <div style={styles.dashBarChart}>
                      <motion.div style={styles.dashBar} animate={{ height: ['40%', '60%', '40%'] }} transition={{ duration: 3, repeat: Infinity }} />
                      <motion.div style={styles.dashBar} animate={{ height: ['70%', '90%', '70%'] }} transition={{ duration: 4, repeat: Infinity }} />
                      <motion.div style={styles.dashBar} animate={{ height: ['50%', '30%', '50%'] }} transition={{ duration: 3.5, repeat: Infinity }} />
                      <motion.div style={styles.dashBar} animate={{ height: ['80%', '100%', '80%'] }} transition={{ duration: 4.5, repeat: Infinity }} />
                    </div>
                  </motion.div>
                </div>
                
                <div style={styles.dashTable}>
                  {[1, 2, 3, 4].map(i => (
                    <div key={i} style={styles.dashTableRow}>
                      <div style={{...styles.dashItemShort, width: '40px', margin: 0}} />
                      <div style={{...styles.dashItemMedium, margin: 0}} />
                      <div style={{...styles.dashItemLong, margin: 0}} />
                    </div>
                  ))}
                </div>
              </div>
            </div>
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
    flexDirection: 'column',
    justifyContent: 'center',
    background: '#FAF9F8',
    overflow: 'hidden',
    padding: '120px 0',
  },
  verticalRule: {
    position: 'absolute',
    left: '10%',
    top: 0,
    bottom: 0,
    width: '1px',
    background: '#E8E5E1',
    zIndex: 1,
  },
  container: {
    position: 'relative',
    zIndex: 2,
    maxWidth: '1400px',
    width: '100%',
    margin: '0 auto',
    padding: '0 5%',
  },
  topHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    borderBottom: '1px solid #1a1a1a',
    paddingBottom: '16px',
    marginBottom: '60px',
    marginLeft: '5%',
  },
  headerLabel: {
    fontFamily: "'Plus Jakarta Sans', sans-serif",
    fontSize: '0.75rem',
    fontWeight: 700,
    letterSpacing: '0.2em',
    color: '#1a1a1a',
  },
  headerYear: {
    fontFamily: "'Playfair Display', serif",
    fontSize: '0.85rem',
    fontStyle: 'italic',
    color: '#0052CC',
  },
  headline: {
    fontFamily: "'Playfair Display', serif",
    fontSize: 'clamp(3.5rem, 6vw, 6rem)',
    fontWeight: 400,
    color: '#1a1a1a',
    lineHeight: 1.05,
    letterSpacing: '-0.03em',
    marginBottom: '80px',
    marginLeft: '5%',
  },
  block: { display: 'block' },
  italic: {
    fontStyle: 'italic',
    color: '#0052CC',
    paddingRight: '12px',
  },
  lowerGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1.5fr',
    gap: '60px',
    marginLeft: '5%',
    alignItems: 'start',
  },
  leftContent: {
    display: 'flex',
    flexDirection: 'column',
    gap: '60px',
  },
  ctaBox: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    width: '100%',
    maxWidth: '360px',
    background: '#FFFFFF',
    padding: '32px',
    border: '1px solid #E8E5E1',
    boxShadow: '0 20px 40px rgba(0,0,0,0.04)',
  },
  emailInput: {
    padding: '16px 0',
    border: 'none',
    borderBottom: '1px solid #ccc',
    background: 'transparent',
    color: '#1a1a1a',
    fontFamily: "'Plus Jakarta Sans', sans-serif",
    fontSize: '0.9rem',
    outline: 'none',
    transition: 'border-color 0.3s ease',
  },
  ctaBtn: {
    marginTop: '16px',
    padding: '16px 32px',
    border: 'none',
    background: '#1a1a1a',
    color: '#FFFFFF',
    fontFamily: "'Plus Jakarta Sans', sans-serif",
    fontSize: '0.8rem',
    fontWeight: 700,
    letterSpacing: '0.1em',
    textTransform: 'uppercase',
    cursor: 'pointer',
  },
  textColumn: {
    display: 'flex',
    flexDirection: 'column',
    maxWidth: '400px',
  },
  sectionTitle: {
    fontFamily: "'Plus Jakarta Sans', sans-serif",
    fontSize: '0.75rem',
    fontWeight: 700,
    letterSpacing: '0.15em',
    textTransform: 'uppercase',
    color: '#0052CC',
    marginBottom: '32px',
    borderTop: '2px solid #0052CC',
    paddingTop: '16px',
    display: 'inline-block',
  },
  list: {
    listStyle: 'none',
    padding: 0,
    margin: 0,
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
  },
  listItem: {
    fontFamily: "'Playfair Display', serif",
    fontSize: '1.25rem',
    fontWeight: 400,
    color: '#333333',
    lineHeight: 1.5,
  },
  // Dashboard Mockup Styles
  dashboardMockup: {
    background: '#FFFFFF',
    borderRadius: '12px',
    border: '1px solid #E8E5E1',
    boxShadow: '0 40px 80px rgba(0,0,0,0.08), 0 10px 20px rgba(0,0,0,0.04)',
    overflow: 'hidden',
    width: '100%',
    height: '500px',
    display: 'flex',
    flexDirection: 'column',
  },
  dashHeader: {
    background: '#F8F9FA',
    borderBottom: '1px solid #E8E5E1',
    padding: '16px 24px',
    display: 'flex',
    alignItems: 'center',
    gap: '20px',
  },
  dashDots: {
    display: 'flex',
    gap: '6px',
  },
  dashDot: {
    width: '10px',
    height: '10px',
    borderRadius: '50%',
  },
  dashTitle: {
    fontFamily: "'Plus Jakarta Sans', sans-serif",
    fontSize: '0.75rem',
    fontWeight: 600,
    color: '#888',
    letterSpacing: '0.05em',
    textTransform: 'uppercase',
  },
  dashBody: {
    display: 'flex',
    flex: 1,
    background: '#FAFAFA',
  },
  dashSidebar: {
    width: '180px',
    background: '#FFFFFF',
    borderRight: '1px solid #E8E5E1',
    padding: '24px',
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
  },
  dashItemLong: { height: '8px', background: '#E8E5E1', borderRadius: '4px', width: '100%', marginBottom: '8px' },
  dashItemMedium: { height: '8px', background: '#F0F0F0', borderRadius: '4px', width: '70%', marginBottom: '8px' },
  dashItemShort: { height: '8px', background: '#F0F0F0', borderRadius: '4px', width: '40%', marginBottom: '8px' },
  dashMain: {
    flex: 1,
    padding: '32px',
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
  },
  dashChartRow: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '24px',
    height: '140px',
  },
  dashCard: {
    background: '#FFFFFF',
    border: '1px solid #E8E5E1',
    borderRadius: '8px',
    padding: '20px',
    display: 'flex',
    alignItems: 'center',
    gap: '20px',
  },
  dashCircle: {
    width: '60px',
    height: '60px',
    borderRadius: '50%',
    border: '8px solid #0052CC',
    borderRightColor: '#E8E5E1',
    transform: 'rotate(-45deg)',
  },
  dashLineGroup: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  dashLine: {
    height: '6px',
    background: '#E8E5E1',
    borderRadius: '3px',
    width: '100%',
  },
  dashBarChart: {
    display: 'flex',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    width: '100%',
    height: '100%',
    paddingTop: '20px',
  },
  dashBar: {
    width: '15%',
    background: '#0052CC',
    borderRadius: '4px 4px 0 0',
  },
  dashTable: {
    background: '#FFFFFF',
    border: '1px solid #E8E5E1',
    borderRadius: '8px',
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
  },
  dashTableRow: {
    display: 'flex',
    alignItems: 'center',
    padding: '16px 24px',
    borderBottom: '1px solid #F0F0F0',
    gap: '24px',
  },
};

export default HeroTwo;
