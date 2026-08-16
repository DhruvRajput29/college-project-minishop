// frontend/src/pages/Contact.js
import { useState } from 'react';

const contactCards = [
  { icon: '📧', title: 'Email Us', value: 'support@minishop.in', sub: 'We reply within 24 hours', color: '#dbeafe', accent: '#2563EB' },
  { icon: '📞', title: 'Call Us', value: '+91 98765 43210', sub: 'Mon–Fri, 9 AM – 6 PM IST', color: '#d1fae5', accent: '#10B981' },
  { icon: '📍', title: 'Visit Us', value: '123 MG Road, Bengaluru', sub: 'Karnataka 560001, India', color: '#fce7f3', accent: '#ec4899' },
  { icon: '🕐', title: 'Working Hours', value: 'Mon–Fri: 9 AM – 6 PM IST', sub: 'Sat: 10 AM – 4 PM  •  Sun: Closed', color: '#fef3c7', accent: '#f59e0b' },
];

const faqs = [
  { q: 'Is MiniShop a real Indian e-commerce store?', a: 'No — MiniShop is a full-stack demo project built with React, Express, and MongoDB to showcase modern CRUD and UI patterns for Indian developers.' },
  { q: 'Can I place real orders?', a: 'No real orders are processed. The store is for demonstration and learning purposes only.' },
  { q: 'How is data stored?', a: 'All product data is stored in a MongoDB database via a Node.js/Express REST API running locally.' },
  { q: 'Is the frontend responsive?', a: 'Yes! The UI is fully responsive and works on desktop, tablet, and mobile screens.' },
];

function Contact() {
  const [hoveredCard, setHoveredCard] = useState(null);
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <div style={styles.page}>

      <section style={styles.heroBanner}>
        <div style={styles.bannerBlob1} />
        <div style={styles.bannerBlob2} />
        <div style={styles.bannerContent}>
          <span style={styles.bannerBadge}>✉️ Get In Touch</span>
          <h1 style={styles.bannerTitle}>
            We Would Love to Hear
            <br />
            <span style={styles.bannerAccent}>From You</span>
          </h1>
          <p style={styles.bannerSub}>
            Have a question, suggestion, or just want to say hello? Reach out through any of the channels below.
          </p>
        </div>
      </section>

      <section style={styles.cardsSection}>
        <div style={styles.sectionInner}>
          <div style={styles.cardsGrid}>
            {contactCards.map((card, i) => (
              <div
                key={i}
                style={{
                  ...styles.contactCard,
                  transform: hoveredCard === i ? 'translateY(-8px)' : 'translateY(0)',
                  boxShadow: hoveredCard === i
                    ? '0 20px 40px rgba(0,0,0,0.12)'
                    : '0 4px 16px rgba(0,0,0,0.06)',
                  borderColor: hoveredCard === i ? card.accent : '#e2e8f0',
                }}
                onMouseEnter={() => setHoveredCard(i)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                <div style={{ ...styles.cardIconWrap, background: card.color }}>
                  <span style={styles.cardIcon}>{card.icon}</span>
                </div>
                <h3 style={styles.cardTitle}>{card.title}</h3>
                <p style={{ ...styles.cardValue, color: card.accent }}>{card.value}</p>
                <p style={styles.cardSub}>{card.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={styles.noticeSec}>
        <div style={styles.sectionInner}>
          <div style={styles.noticeBanner}>
            <span style={styles.noticeIcon}>⚠️</span>
            <div>
              <p style={styles.noticeTitle}>Demo Project Notice</p>
              <p style={styles.noticeSub}>
                MiniShop is a workshop demo project — <strong>no real orders are processed</strong> and no personal data is collected. All contact details shown are for illustration only.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section style={styles.mapSec}>
        <div style={styles.sectionInner}>
          <h2 style={styles.sectionTitle}>📍 Our Location</h2>
          <div style={styles.mapBox}>
            <span style={styles.mapEmoji}>🗺️</span>
            <p style={styles.mapText}>123 MG Road, Bengaluru, Karnataka 560001, India</p>
            <p style={styles.mapSub}>Interactive map would load here in a production environment.</p>
          </div>
        </div>
      </section>

      <section style={styles.faqSec}>
        <div style={styles.sectionInner}>
          <span style={styles.sectionBadge}>Common Questions</span>
          <h2 style={styles.sectionTitle}>Frequently Asked Questions</h2>
          <div style={styles.faqList}>
            {faqs.map((faq, i) => (
              <div
                key={i}
                style={{ ...styles.faqItem, borderColor: openFaq === i ? '#2563EB' : '#e2e8f0' }}
              >
                <button
                  style={styles.faqQuestion}
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                >
                  <span>{faq.q}</span>
                  <span style={{ ...styles.faqChevron, transform: openFaq === i ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                    ▼
                  </span>
                </button>
                {openFaq === i && (
                  <p style={styles.faqAnswer}>{faq.a}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}

const styles = {
  page: { background: '#F8FAFC', fontFamily: "'Inter', sans-serif" },

  heroBanner: {
    background: 'linear-gradient(135deg, #0f172a, #1e3a5f)',
    padding: '5rem 2rem',
    textAlign: 'center',
    position: 'relative',
    overflow: 'hidden',
  },
  bannerBlob1: {
    position: 'absolute', top: '-60px', left: '-60px',
    width: '300px', height: '300px', borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(37,99,235,0.3) 0%, transparent 70%)',
    pointerEvents: 'none',
  },
  bannerBlob2: {
    position: 'absolute', bottom: '-40px', right: '-40px',
    width: '250px', height: '250px', borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(96,165,250,0.2) 0%, transparent 70%)',
    pointerEvents: 'none',
  },
  bannerContent: { position: 'relative', zIndex: 1 },
  bannerBadge: {
    display: 'inline-block',
    background: 'rgba(37,99,235,0.25)',
    color: '#93c5fd',
    border: '1px solid rgba(96,165,250,0.3)',
    borderRadius: '20px',
    padding: '0.35rem 1rem',
    fontSize: '0.82rem',
    fontWeight: 600,
    marginBottom: '1.25rem',
  },
  bannerTitle: {
    fontSize: 'clamp(2rem, 5vw, 3rem)',
    fontWeight: 900,
    color: '#fff',
    lineHeight: 1.2,
    marginBottom: '1rem',
    letterSpacing: '-0.5px',
  },
  bannerAccent: {
    background: 'linear-gradient(90deg, #60a5fa, #a78bfa)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  },
  bannerSub: { color: '#94a3b8', fontSize: '1.05rem', maxWidth: '520px', margin: '0 auto', lineHeight: 1.7 },

  cardsSection: { padding: '4rem 2rem', background: '#F8FAFC' },
  sectionInner: { maxWidth: '1100px', margin: '0 auto' },
  cardsGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.5rem' },
  contactCard: {
    background: '#fff',
    borderRadius: '18px',
    padding: '2rem 1.5rem',
    textAlign: 'center',
    border: '1.5px solid #e2e8f0',
    transition: 'all 0.25s ease',
    cursor: 'default',
  },
  cardIconWrap: {
    width: '64px', height: '64px', borderRadius: '18px',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    margin: '0 auto 1.25rem',
  },
  cardIcon: { fontSize: '1.75rem' },
  cardTitle: { fontSize: '0.9rem', fontWeight: 700, color: '#0f172a', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.5px' },
  cardValue: { fontSize: '1rem', fontWeight: 700, marginBottom: '0.35rem' },
  cardSub: { fontSize: '0.8rem', color: '#94a3b8', lineHeight: 1.5 },

  noticeSec: { padding: '0 2rem 3rem', background: '#F8FAFC' },
  noticeBanner: {
    background: '#fef9c3',
    border: '1.5px solid #fde68a',
    borderRadius: '14px',
    padding: '1.25rem 1.5rem',
    display: 'flex',
    alignItems: 'flex-start',
    gap: '1rem',
  },
  noticeIcon: { fontSize: '1.5rem', flexShrink: 0, marginTop: '2px' },
  noticeTitle: { fontWeight: 700, color: '#92400e', marginBottom: '0.3rem', fontSize: '0.95rem' },
  noticeSub: { color: '#78350f', fontSize: '0.88rem', lineHeight: 1.6 },

  mapSec: { padding: '0 2rem 4rem', background: '#F8FAFC' },
  sectionTitle: { fontSize: 'clamp(1.4rem, 3vw, 1.9rem)', fontWeight: 800, color: '#0f172a', marginBottom: '1.5rem', textAlign: 'center' },
  mapBox: {
    borderRadius: '18px',
    padding: '3rem',
    textAlign: 'center',
    boxShadow: '0 4px 16px rgba(0,0,0,0.05)',
    background: 'linear-gradient(135deg, #f8fafc, #e0e7ff)',
    border: '1.5px solid #e2e8f0',
  },
  mapEmoji: { fontSize: '4rem', display: 'block', marginBottom: '1rem' },
  mapText: { fontWeight: 700, color: '#1e293b', fontSize: '1rem', marginBottom: '0.5rem' },
  mapSub: { color: '#94a3b8', fontSize: '0.85rem' },

  faqSec: { padding: '0 2rem 5rem', background: '#F8FAFC' },
  sectionBadge: {
    display: 'block',
    textAlign: 'center',
    background: '#dbeafe',
    color: '#1d4ed8',
    borderRadius: '20px',
    padding: '0.3rem 1rem',
    fontSize: '0.75rem',
    fontWeight: 700,
    letterSpacing: '0.5px',
    textTransform: 'uppercase',
    marginBottom: '0.75rem',
    width: 'fit-content',
    margin: '0 auto 0.75rem',
  },
  faqList: { display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '1.5rem' },
  faqItem: {
    background: '#fff',
    borderRadius: '12px',
    border: '1.5px solid #e2e8f0',
    overflow: 'hidden',
    transition: 'border-color 0.2s ease',
  },
  faqQuestion: {
    width: '100%',
    padding: '1.1rem 1.4rem',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    fontWeight: 600,
    fontSize: '0.95rem',
    color: '#1e293b',
    textAlign: 'left',
    gap: '1rem',
    fontFamily: "'Inter', sans-serif",
  },
  faqChevron: { flexShrink: 0, fontSize: '0.7rem', color: '#94a3b8', transition: 'transform 0.25s ease' },
  faqAnswer: { padding: '0 1.4rem 1.1rem', fontSize: '0.9rem', color: '#64748b', lineHeight: 1.7 },
};

export default Contact;