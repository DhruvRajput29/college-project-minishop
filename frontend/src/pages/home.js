// frontend/src/pages/Home.js
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

const features = [
  { icon: '⚡', title: 'Lightning Fast', desc: 'Optimised React frontend with instant page transitions and smooth animations.' },
  { icon: '🔒', title: 'Secure Backend', desc: 'Express & MongoDB power the API with proper validation and error handling.' },
  { icon: '📱', title: 'Fully Responsive', desc: 'Looks great on every screen — desktop, tablet, or mobile device.' },
  { icon: '🛒', title: 'Full CRUD', desc: 'Create, read, update and delete products in real time with live database sync.' },
];

const benefits = [
  { emoji: '🚀', label: 'Fast Delivery' },
  { emoji: '💳', label: 'UPI and Card Pay' },
  { emoji: '🔄', label: 'Easy Returns' },
  { emoji: '🎁', label: 'Festive Offers' },
  { emoji: '📦', label: 'Quality Products' },
  { emoji: '🌟', label: '5-Star Service' },
];

function Home() {
  const [visible, setVisible] = useState(false);
  const [hoveredCard, setHoveredCard] = useState(null);
  const [hoveredBenefit, setHoveredBenefit] = useState(null);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 80);
    return () => clearTimeout(t);
  }, []);

  return (
    <div style={styles.page}>
      <section style={styles.hero}>
        <div style={styles.blob1} />
        <div style={styles.blob2} />
        <div style={{ ...styles.heroContent, opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(30px)', transition: 'opacity 0.7s ease, transform 0.7s ease' }}>
          <span style={styles.heroBadge}>Welcome to MiniShop India</span>
          <h1 style={styles.heroTitle}>
            Shop Smarter,<br />
            <span style={styles.heroAccent}>Live Better</span>
          </h1>
          <p style={styles.heroSub}>
            A modern full-stack Indian e-commerce demo powered by React, Express and MongoDB.
            Browse products, manage inventory, and experience a premium desi shopping UI.
          </p>
          <div style={styles.heroBtns}>
            <Link to="/products" style={styles.btnPrimary}
              onMouseEnter={e => { e.currentTarget.style.background = '#1d4ed8'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
              onMouseLeave={e => { e.currentTarget.style.background = '#2563EB'; e.currentTarget.style.transform = 'translateY(0)'; }}>
              Explore Products
            </Link>
            <Link to="/contact" style={styles.btnOutline}
              onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.15)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
              onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.08)'; e.currentTarget.style.transform = 'translateY(0)'; }}>
              Contact Us
            </Link>
          </div>
          <div style={styles.trustStrip}>
            {['4.9/5 Rating', '500+ Products', 'Free Delivery', '100% Secure', 'Made in India'].map((t, i) => (
              <span key={i} style={styles.trustItem}>{t}</span>
            ))}
          </div>
        </div>
        <div style={{ ...styles.heroVisual, opacity: visible ? 1 : 0, transform: visible ? 'translateY(0) rotate(-2deg)' : 'translateY(40px) rotate(-2deg)', transition: 'opacity 0.9s ease 0.2s, transform 0.9s ease 0.2s' }}>
          <div style={styles.visualCard}>
            <div style={styles.visualHeader}>
              <span style={styles.visDot} />
              <span style={{ ...styles.visDot, background: '#fbbf24' }} />
              <span style={{ ...styles.visDot, background: '#34d399' }} />
            </div>
            <div style={styles.visualEmoji}>🛒</div>
            <p style={styles.visualTitle}>MiniShop India</p>
            <p style={styles.visualSub}>Your desi store, reimagined</p>
            <div style={styles.visualStats}>
              {[{ n: '500+', l: 'Products' }, { n: '99%', l: 'Uptime' }, { n: '4.9', l: 'Rating' }].map((s, i) => (
                <div key={i} style={styles.statBlock}>
                  <strong style={styles.statNum}>{s.n}</strong>
                  <span style={styles.statLbl}>{s.l}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section style={styles.ticker}>
        <div style={styles.tickerInner}>
          {['Fast Delivery', 'UPI Pay', 'Easy Returns', 'Festive Offers', 'Quality Products', '5-Star Service',
            'Fast Delivery', 'UPI Pay', 'Easy Returns', 'Festive Offers', 'Quality Products', '5-Star Service'].map((b, i) => (
            <span key={i} style={styles.tickerItem}>{b} <span style={styles.tickerDivider}>|</span></span>
          ))}
        </div>
      </section>

      <section style={styles.section}>
        <div style={styles.sectionInner}>
          <span style={styles.sectionBadge}>Why MiniShop India?</span>
          <h2 style={styles.sectionTitle}>Built for the Modern Indian Web</h2>
          <p style={styles.sectionSub}>Everything you need to explore a full-stack e-commerce app — prices in Indian Rupees, India addresses, and a premium UX.</p>
          <div style={styles.featureGrid}>
            {features.map((f, i) => (
              <div key={i} style={{ ...styles.featureCard, transform: hoveredCard === i ? 'translateY(-8px)' : 'translateY(0)', boxShadow: hoveredCard === i ? '0 20px 40px rgba(37,99,235,0.15)' : '0 4px 16px rgba(0,0,0,0.06)', borderColor: hoveredCard === i ? '#2563EB' : '#e2e8f0' }}
                onMouseEnter={() => setHoveredCard(i)} onMouseLeave={() => setHoveredCard(null)}>
                <div style={{ ...styles.featureIcon, background: hoveredCard === i ? '#dbeafe' : '#f1f5f9' }}>
                  <span style={{ fontSize: '1.8rem' }}>{f.icon}</span>
                </div>
                <h3 style={styles.featureTitle}>{f.title}</h3>
                <p style={styles.featureDesc}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={styles.benefitsSec}>
        <div style={styles.sectionInner}>
          <span style={styles.sectionBadgeLight}>Our Promise</span>
          <h2 style={{ ...styles.sectionTitle, color: '#fff' }}>Why Indians Love Us</h2>
          <div style={styles.benefitsGrid}>
            {benefits.map((b, i) => (
              <div key={i} style={{ ...styles.benefitCard, transform: hoveredBenefit === i ? 'scale(1.05)' : 'scale(1)', background: hoveredBenefit === i ? 'rgba(37,99,235,0.35)' : 'rgba(255,255,255,0.07)', borderColor: hoveredBenefit === i ? 'rgba(96,165,250,0.5)' : 'rgba(255,255,255,0.1)' }}
                onMouseEnter={() => setHoveredBenefit(i)} onMouseLeave={() => setHoveredBenefit(null)}>
                <span style={styles.benefitEmoji}>{b.emoji}</span>
                <p style={styles.benefitLabel}>{b.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={styles.cta}>
        <div style={styles.sectionInner}>
          <h2 style={styles.ctaTitle}>Ready to Explore?</h2>
          <p style={styles.ctaSub}>Jump into the products dashboard and start managing your Indian store inventory — all prices in Rupees.</p>
          <Link to="/products" style={styles.ctaBtn}
            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px) scale(1.04)'; e.currentTarget.style.boxShadow = '0 12px 35px rgba(37,99,235,0.45)'; }}
            onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0) scale(1)'; e.currentTarget.style.boxShadow = '0 4px 15px rgba(37,99,235,0.25)'; }}>
            Go to Products
          </Link>
        </div>
      </section>
    </div>
  );
}

const styles = {
  page: { background: '#F8FAFC', fontFamily: "'Inter', sans-serif" },
  hero: { background: 'linear-gradient(135deg, #0f172a 0%, #1e3a5f 55%, #1e293b 100%)', minHeight: '90vh', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4rem', padding: '5rem 2.5rem', position: 'relative', overflow: 'hidden', flexWrap: 'wrap' },
  blob1: { position: 'absolute', top: '-80px', left: '-80px', width: '400px', height: '400px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(37,99,235,0.25) 0%, transparent 70%)', pointerEvents: 'none' },
  blob2: { position: 'absolute', bottom: '-60px', right: '-60px', width: '300px', height: '300px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(96,165,250,0.2) 0%, transparent 70%)', pointerEvents: 'none' },
  heroContent: { flex: '1 1 420px', maxWidth: '560px', zIndex: 1 },
  heroBadge: { display: 'inline-block', background: 'rgba(37,99,235,0.25)', color: '#93c5fd', border: '1px solid rgba(96,165,250,0.3)', borderRadius: '20px', padding: '0.35rem 1rem', fontSize: '0.82rem', fontWeight: 600, letterSpacing: '0.4px', marginBottom: '1.25rem' },
  heroTitle: { fontSize: 'clamp(2.2rem, 5vw, 3.4rem)', fontWeight: 900, color: '#fff', lineHeight: 1.15, marginBottom: '1.25rem', letterSpacing: '-1px' },
  heroAccent: { background: 'linear-gradient(90deg, #60a5fa, #a78bfa)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' },
  heroSub: { fontSize: '1.05rem', color: '#94a3b8', lineHeight: 1.75, marginBottom: '2rem', maxWidth: '480px' },
  heroBtns: { display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '2rem' },
  btnPrimary: { background: '#2563EB', color: '#fff', textDecoration: 'none', fontWeight: 700, fontSize: '0.95rem', padding: '0.85rem 1.75rem', borderRadius: '12px', boxShadow: '0 4px 15px rgba(37,99,235,0.3)', transition: 'all 0.25s ease', display: 'inline-block' },
  btnOutline: { background: 'rgba(255,255,255,0.08)', color: '#e2e8f0', textDecoration: 'none', fontWeight: 600, fontSize: '0.95rem', padding: '0.85rem 1.75rem', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.15)', transition: 'all 0.25s ease', display: 'inline-block' },
  trustStrip: { display: 'flex', flexWrap: 'wrap', gap: '0.75rem' },
  trustItem: { fontSize: '0.78rem', color: '#64748b', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)', padding: '0.3rem 0.75rem', borderRadius: '20px' },
  heroVisual: { flex: '0 0 auto', zIndex: 1 },
  visualCard: { background: 'linear-gradient(145deg, #1e293b, #0f172a)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '20px', padding: '2rem 2.5rem', textAlign: 'center', boxShadow: '0 30px 60px rgba(0,0,0,0.5)', minWidth: '260px' },
  visualHeader: { display: 'flex', gap: '6px', marginBottom: '1.5rem' },
  visDot: { width: '10px', height: '10px', borderRadius: '50%', background: '#ef4444' },
  visualEmoji: { fontSize: '2.5rem', marginBottom: '0.5rem' },
  visualTitle: { color: '#fff', fontWeight: 800, fontSize: '1.2rem', margin: 0 },
  visualSub: { color: '#64748b', fontSize: '0.82rem', marginTop: '0.25rem', marginBottom: '1.5rem' },
  visualStats: { display: 'flex', gap: '1.5rem', justifyContent: 'center', borderTop: '1px solid rgba(255,255,255,0.07)', paddingTop: '1.25rem' },
  statBlock: { display: 'flex', flexDirection: 'column', gap: '2px', alignItems: 'center' },
  statNum: { color: '#60a5fa', fontSize: '1.1rem', fontWeight: 800 },
  statLbl: { color: '#475569', fontSize: '0.72rem' },
  ticker: { background: '#2563EB', padding: '0.75rem 0', overflow: 'hidden', whiteSpace: 'nowrap' },
  tickerInner: { display: 'inline-flex' },
  tickerItem: { color: '#fff', fontWeight: 600, fontSize: '0.85rem', padding: '0 1rem', opacity: 0.9 },
  tickerDivider: { margin: '0 0.75rem', opacity: 0.5 },
  section: { padding: '5rem 2rem', background: '#F8FAFC' },
  sectionInner: { maxWidth: '1100px', margin: '0 auto', textAlign: 'center' },
  sectionBadge: { display: 'inline-block', background: '#dbeafe', color: '#1d4ed8', borderRadius: '20px', padding: '0.3rem 1rem', fontSize: '0.78rem', fontWeight: 700, letterSpacing: '0.5px', textTransform: 'uppercase', marginBottom: '1rem' },
  sectionTitle: { fontSize: 'clamp(1.6rem, 3vw, 2.25rem)', fontWeight: 800, color: '#0f172a', marginBottom: '0.75rem', letterSpacing: '-0.5px' },
  sectionSub: { color: '#64748b', fontSize: '1rem', maxWidth: '560px', margin: '0 auto 3rem', lineHeight: 1.7 },
  featureGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: '1.5rem', marginTop: '1rem' },
  featureCard: { background: '#fff', borderRadius: '16px', padding: '1.75rem 1.5rem', textAlign: 'left', border: '1.5px solid #e2e8f0', transition: 'all 0.25s ease', cursor: 'default' },
  featureIcon: { width: '56px', height: '56px', borderRadius: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.1rem', transition: 'background 0.25s ease' },
  featureTitle: { fontSize: '1rem', fontWeight: 700, color: '#0f172a', marginBottom: '0.5rem' },
  featureDesc: { fontSize: '0.88rem', color: '#64748b', lineHeight: 1.65 },
  benefitsSec: { background: 'linear-gradient(135deg, #0f172a, #1e293b)', padding: '5rem 2rem' },
  sectionBadgeLight: { display: 'inline-block', background: 'rgba(37,99,235,0.25)', color: '#93c5fd', border: '1px solid rgba(96,165,250,0.3)', borderRadius: '20px', padding: '0.3rem 1rem', fontSize: '0.78rem', fontWeight: 700, letterSpacing: '0.5px', textTransform: 'uppercase', marginBottom: '1rem' },
  benefitsGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '1.25rem', marginTop: '2.5rem' },
  benefitCard: { borderRadius: '16px', padding: '1.75rem 1rem', textAlign: 'center', border: '1px solid rgba(255,255,255,0.1)', transition: 'all 0.25s ease', cursor: 'default' },
  benefitEmoji: { fontSize: '2.2rem', display: 'block', marginBottom: '0.75rem' },
  benefitLabel: { color: '#e2e8f0', fontWeight: 600, fontSize: '0.9rem', margin: 0 },
  cta: { padding: '5rem 2rem', background: '#F8FAFC' },
  ctaTitle: { fontSize: 'clamp(1.6rem, 3vw, 2.2rem)', fontWeight: 800, color: '#0f172a', marginBottom: '0.75rem' },
  ctaSub: { color: '#64748b', fontSize: '1rem', marginBottom: '2rem', lineHeight: 1.6 },
  ctaBtn: { display: 'inline-block', background: '#2563EB', color: '#fff', textDecoration: 'none', fontWeight: 700, fontSize: '1rem', padding: '1rem 2.25rem', borderRadius: '14px', boxShadow: '0 4px 15px rgba(37,99,235,0.25)', transition: 'all 0.25s ease' },
};

export default Home;