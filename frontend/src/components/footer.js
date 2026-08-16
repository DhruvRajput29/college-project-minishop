// frontend/src/components/Footer.js
import { Link } from 'react-router-dom';

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer style={styles.footer}>
      <div style={styles.container}>
        <div style={styles.col}>
          <div style={styles.brandRow}>
            <span style={styles.brandIcon}>🛒</span>
            <span style={styles.brandName}>Mini<span style={styles.brandAccent}>Shop</span></span>
          </div>
          <p style={styles.brandTagline}>
            Your modern Indian mini e-commerce experience. Built with love using React, Express and MongoDB.
          </p>
          <div style={styles.socialRow}>
            {['🐦 Twitter', '📘 Facebook', '📸 Instagram', '💼 LinkedIn'].map((s, i) => (
              <span
                key={i}
                style={styles.socialBadge}
                onMouseEnter={e => {
                  e.currentTarget.style.background = 'rgba(96,165,250,0.2)';
                  e.currentTarget.style.color = '#60a5fa';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.background = 'rgba(255,255,255,0.06)';
                  e.currentTarget.style.color = '#94a3b8';
                }}
              >
                {s}
              </span>
            ))}
          </div>
        </div>

        <div style={styles.col}>
          <h4 style={styles.colTitle}>Quick Links</h4>
          <div style={styles.linkList}>
            {[
              { to: '/', label: '🏠 Home' },
              { to: '/products', label: '📦 Products' },
              { to: '/contact', label: '✉️ Contact' },
            ].map(({ to, label }) => (
              <Link
                key={to}
                to={to}
                style={styles.footerLink}
                onMouseEnter={e => {
                  e.currentTarget.style.color = '#60a5fa';
                  e.currentTarget.style.paddingLeft = '8px';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.color = '#94a3b8';
                  e.currentTarget.style.paddingLeft = '0';
                }}
              >
                {label}
              </Link>
            ))}
          </div>
        </div>

        <div style={styles.col}>
          <h4 style={styles.colTitle}>Contact</h4>
          <div style={styles.linkList}>
            <p style={styles.contactItem}>📧 support@minishop.in</p>
            <p style={styles.contactItem}>📞 +91 98765 43210</p>
            <p style={styles.contactItem}>📍 123 MG Road, Bengaluru, Karnataka 560001</p>
            <p style={styles.contactItem}>🕐 Mon–Fri: 9 AM – 6 PM IST</p>
          </div>
        </div>
      </div>

      <div style={styles.bottomBar}>
        <p style={styles.bottomText}>
          © {year} MiniShop India — All Rights Reserved. Built with React, Express and MongoDB.
        </p>
        <p style={styles.bottomRight}>
          <span style={styles.badge}>v1.0</span>
          <span style={styles.badge}>🇮🇳 Made in India</span>
        </p>
      </div>
    </footer>
  );
}

const styles = {
  footer: {
    background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
    color: '#cbd5e1',
    marginTop: 'auto',
    borderTop: '1px solid rgba(255,255,255,0.06)',
  },
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '3rem 2rem',
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
    gap: '2rem',
  },
  col: { display: 'flex', flexDirection: 'column', gap: '1rem' },
  brandRow: { display: 'flex', alignItems: 'center', gap: '0.5rem' },
  brandIcon: { fontSize: '1.5rem' },
  brandName: { fontSize: '1.3rem', fontWeight: 800, color: '#fff' },
  brandAccent: { color: '#60a5fa' },
  brandTagline: { fontSize: '0.85rem', color: '#64748b', lineHeight: 1.6, maxWidth: '260px' },
  socialRow: { display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '0.5rem' },
  socialBadge: {
    fontSize: '0.75rem',
    padding: '0.3rem 0.6rem',
    background: 'rgba(255,255,255,0.06)',
    color: '#94a3b8',
    borderRadius: '20px',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    border: '1px solid rgba(255,255,255,0.08)',
  },
  colTitle: {
    color: '#fff',
    fontWeight: 700,
    fontSize: '0.95rem',
    letterSpacing: '0.5px',
    textTransform: 'uppercase',
    marginBottom: '0.25rem',
    borderBottom: '2px solid #2563EB',
    paddingBottom: '0.5rem',
    display: 'inline-block',
  },
  linkList: { display: 'flex', flexDirection: 'column', gap: '0.6rem' },
  footerLink: {
    color: '#94a3b8',
    textDecoration: 'none',
    fontSize: '0.9rem',
    transition: 'all 0.2s ease',
    display: 'block',
  },
  contactItem: { fontSize: '0.88rem', color: '#94a3b8', lineHeight: 1.6 },
  bottomBar: {
    borderTop: '1px solid rgba(255,255,255,0.08)',
    padding: '1.25rem 2rem',
    maxWidth: '1200px',
    margin: '0 auto',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '0.75rem',
  },
  bottomText: { fontSize: '0.82rem', color: '#475569' },
  bottomRight: { display: 'flex', gap: '0.5rem', alignItems: 'center' },
  badge: {
    fontSize: '0.75rem',
    padding: '0.2rem 0.6rem',
    background: 'rgba(37,99,235,0.25)',
    color: '#60a5fa',
    borderRadius: '20px',
    border: '1px solid rgba(37,99,235,0.35)',
  },
};

export default Footer;