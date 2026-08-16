// frontend/src/components/Navbar.js
import { Link, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';

function Navbar() {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [hoveredLink, setHoveredLink] = useState(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menu on route change
  useEffect(() => { setMenuOpen(false); }, [location]);

  const isActive = (path) => location.pathname === path;

  const navLinks = [
    { path: '/', label: '🏠 Home' },
    { path: '/products', label: '📦 Products' },
    { path: '/contact', label: '✉️ Contact' },
  ];

  return (
    <nav style={{
      ...styles.nav,
      boxShadow: scrolled ? '0 4px 30px rgba(0,0,0,0.25)' : '0 2px 10px rgba(0,0,0,0.15)',
      backdropFilter: 'blur(12px)',
    }}>
      {/* Logo */}
      <Link to="/" style={styles.logoLink}>
        <div style={styles.logoContainer}>
          <span style={styles.logoIcon}>🛒</span>
          <span style={styles.logoText}>Mini<span style={styles.logoAccent}>Shop</span></span>
        </div>
      </Link>

      {/* Desktop Nav Links */}
      <div style={styles.links}>
        {navLinks.map(({ path, label }) => (
          <Link
            key={path}
            to={path}
            style={{
              ...styles.link,
              ...(isActive(path) ? styles.activeLink : {}),
              ...(hoveredLink === path && !isActive(path) ? styles.hoveredLink : {}),
            }}
            onMouseEnter={() => setHoveredLink(path)}
            onMouseLeave={() => setHoveredLink(null)}
          >
            {label}
            {isActive(path) && <span style={styles.activeDot}></span>}
          </Link>
        ))}
        <Link to="/products" style={styles.ctaButton}
          onMouseEnter={e => { e.currentTarget.style.background = '#1d4ed8'; e.currentTarget.style.transform = 'translateY(-1px)'; e.currentTarget.style.boxShadow = '0 4px 15px rgba(37,99,235,0.5)'; }}
          onMouseLeave={e => { e.currentTarget.style.background = '#2563EB'; e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}
        >
          + Add Product
        </Link>
      </div>

      {/* Mobile Hamburger */}
      <button
        style={styles.hamburger}
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
      >
        <span style={{ ...styles.bar, transform: menuOpen ? 'rotate(45deg) translateY(7px)' : 'none' }}></span>
        <span style={{ ...styles.bar, opacity: menuOpen ? 0 : 1 }}></span>
        <span style={{ ...styles.bar, transform: menuOpen ? 'rotate(-45deg) translateY(-7px)' : 'none' }}></span>
      </button>

      {/* Mobile Menu Dropdown */}
      {menuOpen && (
        <div style={styles.mobileMenu}>
          {navLinks.map(({ path, label }) => (
            <Link
              key={path}
              to={path}
              style={{
                ...styles.mobileLink,
                ...(isActive(path) ? styles.mobileLinkActive : {}),
              }}
            >
              {label}
            </Link>
          ))}
          <Link to="/products" style={styles.mobileCta}>+ Add Product</Link>
        </div>
      )}
    </nav>
  );
}

const styles = {
  nav: {
    position: 'sticky',
    top: 0,
    zIndex: 1000,
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '0.85rem 2.5rem',
    background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
    color: '#fff',
    transition: 'box-shadow 0.3s ease',
  },
  logoLink: { textDecoration: 'none' },
  logoContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
  },
  logoIcon: { fontSize: '1.6rem' },
  logoText: {
    fontSize: '1.4rem',
    fontWeight: 800,
    color: '#fff',
    letterSpacing: '-0.5px',
  },
  logoAccent: { color: '#60a5fa' },
  links: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.25rem',
  },
  link: {
    position: 'relative',
    color: '#cbd5e1',
    textDecoration: 'none',
    fontWeight: 500,
    fontSize: '0.9rem',
    padding: '0.5rem 0.85rem',
    borderRadius: '8px',
    transition: 'all 0.2s ease',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '2px',
  },
  activeLink: {
    color: '#fff',
    background: 'rgba(255,255,255,0.12)',
  },
  hoveredLink: {
    color: '#fff',
    background: 'rgba(255,255,255,0.07)',
  },
  activeDot: {
    width: '4px',
    height: '4px',
    borderRadius: '50%',
    background: '#60a5fa',
    display: 'block',
  },
  ctaButton: {
    marginLeft: '0.75rem',
    background: '#2563EB',
    color: '#fff',
    textDecoration: 'none',
    fontWeight: 600,
    fontSize: '0.85rem',
    padding: '0.55rem 1.1rem',
    borderRadius: '8px',
    transition: 'all 0.2s ease',
    whiteSpace: 'nowrap',
  },
  hamburger: {
    display: 'none',
    flexDirection: 'column',
    gap: '5px',
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    padding: '4px',
  },
  bar: {
    display: 'block',
    width: '22px',
    height: '2px',
    background: '#fff',
    borderRadius: '2px',
    transition: 'all 0.3s ease',
  },
  mobileMenu: {
    position: 'absolute',
    top: '100%',
    left: 0,
    right: 0,
    background: '#0f172a',
    padding: '1rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
    boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
    borderTop: '1px solid rgba(255,255,255,0.08)',
  },
  mobileLink: {
    color: '#cbd5e1',
    textDecoration: 'none',
    fontWeight: 500,
    padding: '0.75rem 1rem',
    borderRadius: '8px',
    fontSize: '0.95rem',
    transition: 'background 0.2s',
  },
  mobileLinkActive: {
    color: '#fff',
    background: 'rgba(37,99,235,0.3)',
  },
  mobileCta: {
    background: '#2563EB',
    color: '#fff',
    textDecoration: 'none',
    fontWeight: 600,
    padding: '0.75rem 1rem',
    borderRadius: '8px',
    textAlign: 'center',
    marginTop: '0.25rem',
  },
};

export default Navbar;