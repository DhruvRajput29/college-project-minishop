// frontend/src/components/ProductCard.js
import { useState } from 'react';

const CATEGORY_COLORS = {
  Electronics: { bg: '#dbeafe', text: '#1d4ed8', dot: '#3b82f6' },
  Clothing: { bg: '#fce7f3', text: '#be185d', dot: '#ec4899' },
  Food: { bg: '#d1fae5', text: '#065f46', dot: '#10b981' },
  Books: { bg: '#ede9fe', text: '#6d28d9', dot: '#8b5cf6' },
  Home: { bg: '#fff7ed', text: '#c2410c', dot: '#f97316' },
  Sports: { bg: '#ecfdf5', text: '#047857', dot: '#34d399' },
};

const PRODUCT_EMOJIS = ['🖥️', '👕', '🍎', '📚', '🏠', '⚽', '🎮', '💄', '🎧', '📱'];

function getCategoryStyle(category) {
  const key = Object.keys(CATEGORY_COLORS).find(
    (k) => k.toLowerCase() === (category || '').toLowerCase()
  );
  return CATEGORY_COLORS[key] || { bg: '#f1f5f9', text: '#475569', dot: '#94a3b8' };
}

function getProductEmoji(name) {
  const hash = (name || '').split('').reduce((a, c) => a + c.charCodeAt(0), 0);
  return PRODUCT_EMOJIS[hash % PRODUCT_EMOJIS.length];
}

function ProductCard({ product, onEdit, onDelete }) {
  const [hovered, setHovered] = useState(false);
  const catStyle = getCategoryStyle(product.category);
  const emoji = getProductEmoji(product.name);

  return (
    <div
      style={{
        ...styles.card,
        transform: hovered ? 'translateY(-6px) scale(1.01)' : 'translateY(0) scale(1)',
        boxShadow: hovered
          ? '0 20px 40px rgba(0,0,0,0.14), 0 0 0 1px rgba(37,99,235,0.15)'
          : '0 4px 16px rgba(0,0,0,0.07)',
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image Placeholder */}
      <div style={{ ...styles.imagePlaceholder, background: hovered ? '#e0e7ff' : '#f1f5f9' }}>
        <span style={styles.productEmoji}>{emoji}</span>
        {/* Stock Badge */}
        <span style={{
          ...styles.stockBadge,
          background: product.inStock ? '#dcfce7' : '#fee2e2',
          color: product.inStock ? '#15803d' : '#b91c1c',
          border: product.inStock ? '1px solid #bbf7d0' : '1px solid #fecaca',
        }}>
          {product.inStock ? '✅ In Stock' : '❌ Out of Stock'}
        </span>
      </div>

      {/* Card Body */}
      <div style={styles.body}>
        {/* Category Badge */}
        <span style={{
          ...styles.catBadge,
          background: catStyle.bg,
          color: catStyle.text,
        }}>
          <span style={{ ...styles.catDot, background: catStyle.dot }}></span>
          {product.category || 'General'}
        </span>

        {/* Title */}
        <h3 style={styles.title}>{product.name}</h3>

        {/* Description */}
        <p style={styles.description}>{product.description || 'No description provided.'}</p>

        {/* Price */}
        <div style={styles.priceRow}>
          <span style={styles.price}>₹{product.price.toFixed(2)}</span>
          <span style={styles.priceLabel}>per piece</span>
        </div>

        {/* Action Buttons */}
        <div style={styles.actions}>
          <button
            onClick={() => onEdit(product)}
            style={styles.editBtn}
            onMouseEnter={e => { e.currentTarget.style.background = '#1d4ed8'; e.currentTarget.style.color = '#fff'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#2563EB'; }}
          >
            ✏️ Edit
          </button>
          <button
            onClick={() => onDelete(product._id)}
            style={styles.deleteBtn}
            onMouseEnter={e => { e.currentTarget.style.background = '#b91c1c'; e.currentTarget.style.transform = 'scale(1.03)'; }}
            onMouseLeave={e => { e.currentTarget.style.background = '#EF4444'; e.currentTarget.style.transform = 'scale(1)'; }}
          >
            🗑️ Delete
          </button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  card: {
    background: '#fff',
    borderRadius: '16px',
    overflow: 'hidden',
    width: '280px',
    flexShrink: 0,
    transition: 'transform 0.25s ease, box-shadow 0.25s ease',
    cursor: 'default',
    border: '1px solid #e2e8f0',
  },
  imagePlaceholder: {
    height: '140px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    transition: 'background 0.3s ease',
  },
  productEmoji: { fontSize: '3.5rem', userSelect: 'none' },
  stockBadge: {
    position: 'absolute',
    top: '10px',
    right: '10px',
    fontSize: '0.7rem',
    fontWeight: 600,
    padding: '0.25rem 0.6rem',
    borderRadius: '20px',
  },
  body: { padding: '1.1rem 1.25rem 1.25rem' },
  catBadge: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '5px',
    fontSize: '0.7rem',
    fontWeight: 600,
    padding: '0.25rem 0.6rem',
    borderRadius: '20px',
    letterSpacing: '0.3px',
    textTransform: 'uppercase',
    marginBottom: '0.6rem',
  },
  catDot: { width: '6px', height: '6px', borderRadius: '50%', display: 'inline-block' },
  title: {
    fontSize: '1rem',
    fontWeight: 700,
    color: '#0f172a',
    marginBottom: '0.4rem',
    lineHeight: 1.3,
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
  },
  description: {
    fontSize: '0.82rem',
    color: '#64748b',
    lineHeight: 1.5,
    marginBottom: '0.85rem',
    overflow: 'hidden',
    display: '-webkit-box',
    WebkitLineClamp: 2,
    WebkitBoxOrient: 'vertical',
  },
  priceRow: { display: 'flex', alignItems: 'baseline', gap: '0.4rem', marginBottom: '1rem' },
  price: { fontSize: '1.4rem', fontWeight: 800, color: '#2563EB' },
  priceLabel: { fontSize: '0.75rem', color: '#94a3b8' },
  actions: { display: 'flex', gap: '0.5rem' },
  editBtn: {
    flex: 1,
    padding: '0.55rem',
    fontSize: '0.8rem',
    fontWeight: 600,
    cursor: 'pointer',
    border: '2px solid #2563EB',
    borderRadius: '8px',
    background: 'transparent',
    color: '#2563EB',
    transition: 'all 0.2s ease',
  },
  deleteBtn: {
    flex: 1,
    padding: '0.55rem',
    fontSize: '0.8rem',
    fontWeight: 600,
    cursor: 'pointer',
    border: 'none',
    borderRadius: '8px',
    background: '#EF4444',
    color: '#fff',
    transition: 'all 0.2s ease',
  },
};

export default ProductCard;