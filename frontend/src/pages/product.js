// frontend/src/pages/Products.js
import { useState, useEffect } from 'react';
import ProductCard from '../components/productcard';
import { getProducts, createProduct, updateProduct, deleteProduct } from '../services/api';

const emptyForm = { name: '', price: '', description: '', category: '', inStock: true };

const CATEGORIES = ['All', 'Electronics', 'Clothing', 'Food', 'Books', 'Home', 'Sports', 'Other'];

function Products() {
  const [products, setProducts]     = useState([]);
  const [form, setForm]             = useState(emptyForm);
  const [editingId, setEditingId]   = useState(null);
  const [loading, setLoading]       = useState(true);
  const [search, setSearch]         = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [toast, setToast]           = useState(null); // { type:'success'|'error', msg }
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => { fetchProducts(); }, []);

  const showToast = (type, msg) => {
    setToast({ type, msg });
    setTimeout(() => setToast(null), 3200);
  };

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const res = await getProducts();
      setProducts(res.data);
    } catch {
      showToast('error', 'Failed to load products. Is the server running?');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const payload = { ...form, price: parseFloat(form.price) };
      if (editingId) {
        await updateProduct(editingId, payload);
        showToast('success', `"${form.name}" updated successfully! ✅`);
      } else {
        await createProduct(payload);
        showToast('success', `"${form.name}" added to the store! 🎉`);
      }
      setForm(emptyForm);
      setEditingId(null);
      fetchProducts();
    } catch {
      showToast('error', 'Something went wrong. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleEdit = (product) => {
    setForm({ name: product.name, price: product.price, description: product.description, category: product.category, inStock: product.inStock });
    setEditingId(product._id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this product?')) return;
    try {
      await deleteProduct(id);
      showToast('success', 'Product deleted successfully.');
      fetchProducts();
    } catch {
      showToast('error', 'Delete failed. Please try again.');
    }
  };

  // Filter
  const filtered = products.filter((p) => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) ||
      (p.category || '').toLowerCase().includes(search.toLowerCase());
    const matchCat = activeCategory === 'All' || (p.category || '').toLowerCase() === activeCategory.toLowerCase();
    return matchSearch && matchCat;
  });

  return (
    <div style={styles.page}>

      {/* ── TOAST ── */}
      {toast && (
        <div style={{ ...styles.toast, background: toast.type === 'success' ? '#10B981' : '#EF4444' }}>
          {toast.type === 'success' ? '✅' : '❌'} {toast.msg}
        </div>
      )}

      {/* ── PAGE HEADER ── */}
      <div style={styles.pageHeader}>
        <div>
          <h1 style={styles.pageTitle}>📦 Products Dashboard</h1>
          <p style={styles.pageSubtitle}>Manage your store inventory — add, edit, and remove products in real time.</p>
        </div>
        <div style={styles.headerStats}>
          <div style={styles.statPill}>🗂️ <strong>{products.length}</strong> Total</div>
          <div style={{ ...styles.statPill, background: '#dcfce7', color: '#15803d' }}>
            ✅ <strong>{products.filter(p => p.inStock).length}</strong> In Stock
          </div>
          <div style={{ ...styles.statPill, background: '#fee2e2', color: '#b91c1c' }}>
            ❌ <strong>{products.filter(p => !p.inStock).length}</strong> Out
          </div>
        </div>
      </div>

      {/* ── FORM PANEL ── */}
      <div style={{ ...styles.formPanel, borderColor: editingId ? '#f59e0b' : '#2563EB' }}>
        <h2 style={styles.formTitle}>
          {editingId ? '✏️ Edit Product' : '➕ Add New Product'}
          {editingId && <span style={styles.editingBadge}>Editing Mode</span>}
        </h2>
        <form onSubmit={handleSubmit} style={styles.form}>
          {/* Row 1 */}
          <div style={styles.inputGroup}>
            <label style={styles.label}>🏷️ Product Name *</label>
            <input name="name" placeholder="e.g. iPhone 15 Pro" value={form.name} onChange={handleChange} required style={styles.input}
              onFocus={e => e.target.style.borderColor = '#2563EB'}
              onBlur={e => e.target.style.borderColor = '#e2e8f0'} />
          </div>
          <div style={styles.inputGroup}>
            <label style={styles.label}>💰 Price (₹ INR) *</label>
            <input name="price" type="number" step="0.01" min="0" placeholder="e.g. 49999" value={form.price} onChange={handleChange} required style={styles.input}
              onFocus={e => e.target.style.borderColor = '#2563EB'}
              onBlur={e => e.target.style.borderColor = '#e2e8f0'} />
          </div>
          {/* Row 2 */}
          <div style={styles.inputGroup}>
            <label style={styles.label}>📂 Category</label>
            <select name="category" value={form.category} onChange={handleChange} style={styles.input}
              onFocus={e => e.target.style.borderColor = '#2563EB'}
              onBlur={e => e.target.style.borderColor = '#e2e8f0'}>
              <option value="">Select category…</option>
              {CATEGORIES.filter(c => c !== 'All').map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div style={styles.inputGroup}>
            <label style={styles.label}>📝 Description</label>
            <input name="description" placeholder="Short product description…" value={form.description} onChange={handleChange} style={styles.input}
              onFocus={e => e.target.style.borderColor = '#2563EB'}
              onBlur={e => e.target.style.borderColor = '#e2e8f0'} />
          </div>
          {/* Row 3: checkbox + buttons */}
          <div style={styles.formFooter}>
            <label style={styles.checkLabel}>
              <div style={{ ...styles.checkBox, background: form.inStock ? '#2563EB' : '#e2e8f0', borderColor: form.inStock ? '#2563EB' : '#cbd5e1' }}>
                {form.inStock && <span style={{ color: '#fff', fontSize: '0.7rem', fontWeight: 700 }}>✓</span>}
              </div>
              <input name="inStock" type="checkbox" checked={form.inStock} onChange={handleChange} style={{ display: 'none' }} />
              <span style={{ color: '#374151', fontWeight: 500 }}>In Stock</span>
            </label>
            <div style={styles.formActions}>
              {editingId && (
                <button type="button" onClick={() => { setForm(emptyForm); setEditingId(null); }} style={styles.cancelBtn}
                  onMouseEnter={e => e.currentTarget.style.background = '#f1f5f9'}
                  onMouseLeave={e => e.currentTarget.style.background = '#fff'}>
                  ✕ Cancel
                </button>
              )}
              <button type="submit" disabled={submitting} style={{ ...styles.submitBtn, background: editingId ? '#f59e0b' : '#2563EB', opacity: submitting ? 0.7 : 1 }}
                onMouseEnter={e => { if (!submitting) e.currentTarget.style.transform = 'translateY(-2px)'; }}
                onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>
                {submitting ? '⏳ Saving…' : editingId ? '💾 Update Product' : '🚀 Add Product'}
              </button>
            </div>
          </div>
        </form>
      </div>

      {/* ── SEARCH & FILTER ── */}
      <div style={styles.controls}>
        <div style={styles.searchWrap}>
          <span style={styles.searchIcon}>🔍</span>
          <input
            placeholder="Search products by name or category…"
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={styles.searchInput}
            onFocus={e => e.target.style.borderColor = '#2563EB'}
            onBlur={e => e.target.style.borderColor = '#e2e8f0'}
          />
          {search && (
            <button onClick={() => setSearch('')} style={styles.clearBtn}>✕</button>
          )}
        </div>
        <div style={styles.catFilters}>
          {CATEGORIES.map(cat => (
            <button key={cat} onClick={() => setActiveCategory(cat)}
              style={{ ...styles.catBtn, ...(activeCategory === cat ? styles.catBtnActive : {}) }}
              onMouseEnter={e => { if (activeCategory !== cat) e.currentTarget.style.background = '#f1f5f9'; }}
              onMouseLeave={e => { if (activeCategory !== cat) e.currentTarget.style.background = '#fff'; }}>
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* ── PRODUCT GRID ── */}
      {loading ? (
        <div style={styles.skeletonGrid}>
          {[...Array(6)].map((_, i) => (
            <div key={i} style={styles.skeleton}>
              <div style={styles.skeletonImg} />
              <div style={styles.skeletonLine} />
              <div style={{ ...styles.skeletonLine, width: '60%' }} />
              <div style={{ ...styles.skeletonLine, width: '80%' }} />
            </div>
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div style={styles.emptyState}>
          <span style={styles.emptyIcon}>{search || activeCategory !== 'All' ? '🔍' : '📭'}</span>
          <h3 style={styles.emptyTitle}>
            {search || activeCategory !== 'All' ? 'No products match your search' : 'No products yet'}
          </h3>
          <p style={styles.emptyDesc}>
            {search || activeCategory !== 'All'
              ? 'Try a different keyword or category filter.'
              : 'Add your first product using the form above!'}
          </p>
          {(search || activeCategory !== 'All') && (
            <button onClick={() => { setSearch(''); setActiveCategory('All'); }} style={styles.resetBtn}>
              ↩ Reset Filters
            </button>
          )}
        </div>
      ) : (
        <>
          <p style={styles.resultsCount}>Showing <strong>{filtered.length}</strong> of {products.length} products</p>
          <div style={styles.grid}>
            {filtered.map((product) => (
              <ProductCard
                key={product._id}
                product={product}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

const styles = {
  page: { padding: '2.5rem 2rem', maxWidth: '1200px', margin: '0 auto', fontFamily: "'Inter', sans-serif", minHeight: '80vh' },

  /* Toast */
  toast: {
    position: 'fixed', top: '80px', right: '20px', zIndex: 9999,
    color: '#fff', fontWeight: 600, fontSize: '0.9rem',
    padding: '0.9rem 1.4rem', borderRadius: '12px',
    boxShadow: '0 8px 25px rgba(0,0,0,0.2)',
    animation: 'slideIn 0.3s ease',
  },

  /* Header */
  pageHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem', marginBottom: '2rem' },
  pageTitle: { fontSize: 'clamp(1.5rem, 3vw, 2rem)', fontWeight: 800, color: '#0f172a', margin: 0 },
  pageSubtitle: { color: '#64748b', fontSize: '0.92rem', marginTop: '0.3rem' },
  headerStats: { display: 'flex', gap: '0.6rem', flexWrap: 'wrap' },
  statPill: { background: '#f1f5f9', color: '#475569', borderRadius: '20px', padding: '0.4rem 0.9rem', fontSize: '0.82rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.4rem' },

  /* Form panel */
  formPanel: {
    background: '#fff',
    borderRadius: '20px',
    padding: '2rem',
    marginBottom: '2rem',
    boxShadow: '0 4px 20px rgba(0,0,0,0.07)',
    border: '2px solid #2563EB',
    transition: 'border-color 0.3s ease',
  },
  formTitle: { fontSize: '1.1rem', fontWeight: 700, color: '#0f172a', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem' },
  editingBadge: { fontSize: '0.7rem', background: '#fef3c7', color: '#92400e', padding: '0.2rem 0.6rem', borderRadius: '20px', fontWeight: 600 },
  form: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' },
  inputGroup: { display: 'flex', flexDirection: 'column', gap: '0.4rem' },
  label: { fontSize: '0.8rem', fontWeight: 600, color: '#374151' },
  input: {
    padding: '0.7rem 0.9rem',
    borderRadius: '10px',
    border: '1.5px solid #e2e8f0',
    fontSize: '0.9rem',
    color: '#1e293b',
    background: '#f8fafc',
    outline: 'none',
    transition: 'border-color 0.2s ease',
    width: '100%',
    fontFamily: "'Inter', sans-serif",
  },
  formFooter: { gridColumn: '1 / -1', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', marginTop: '0.5rem' },
  checkLabel: { display: 'flex', alignItems: 'center', gap: '0.6rem', cursor: 'pointer' },
  checkBox: { width: '20px', height: '20px', borderRadius: '6px', border: '2px solid', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.2s ease' },
  formActions: { display: 'flex', gap: '0.75rem' },
  cancelBtn: { padding: '0.65rem 1.25rem', borderRadius: '10px', border: '1.5px solid #e2e8f0', background: '#fff', color: '#374151', fontWeight: 600, fontSize: '0.88rem', cursor: 'pointer', transition: 'background 0.2s ease', fontFamily: "'Inter', sans-serif" },
  submitBtn: { padding: '0.65rem 1.5rem', borderRadius: '10px', border: 'none', color: '#fff', fontWeight: 700, fontSize: '0.9rem', cursor: 'pointer', transition: 'all 0.2s ease', fontFamily: "'Inter', sans-serif" },

  /* Search & filter */
  controls: { marginBottom: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem' },
  searchWrap: { position: 'relative', maxWidth: '480px' },
  searchIcon: { position: 'absolute', left: '0.85rem', top: '50%', transform: 'translateY(-50%)', fontSize: '1rem', pointerEvents: 'none' },
  searchInput: {
    width: '100%',
    padding: '0.75rem 2.5rem 0.75rem 2.4rem',
    border: '1.5px solid #e2e8f0',
    borderRadius: '12px',
    fontSize: '0.9rem',
    background: '#fff',
    outline: 'none',
    transition: 'border-color 0.2s ease',
    fontFamily: "'Inter', sans-serif",
    boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
  },
  clearBtn: { position: 'absolute', right: '0.75rem', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', fontSize: '0.85rem', color: '#94a3b8' },
  catFilters: { display: 'flex', flexWrap: 'wrap', gap: '0.5rem' },
  catBtn: { padding: '0.4rem 0.85rem', borderRadius: '20px', border: '1.5px solid #e2e8f0', background: '#fff', fontSize: '0.82rem', fontWeight: 500, color: '#475569', cursor: 'pointer', transition: 'all 0.2s ease', fontFamily: "'Inter', sans-serif" },
  catBtnActive: { background: '#2563EB', color: '#fff', borderColor: '#2563EB', fontWeight: 600 },

  /* Results count */
  resultsCount: { fontSize: '0.85rem', color: '#64748b', marginBottom: '1.25rem' },

  /* Grid */
  grid: { display: 'flex', flexWrap: 'wrap', gap: '1.5rem' },

  /* Skeleton */
  skeletonGrid: { display: 'flex', flexWrap: 'wrap', gap: '1.5rem' },
  skeleton: { width: '280px', borderRadius: '16px', overflow: 'hidden', background: '#fff', border: '1px solid #e2e8f0', padding: '0 0 1.25rem' },
  skeletonImg: { height: '140px', background: 'linear-gradient(90deg, #f1f5f9, #e2e8f0, #f1f5f9)', backgroundSize: '200%', animation: 'shimmer 1.4s infinite' },
  skeletonLine: { height: '14px', background: 'linear-gradient(90deg, #f1f5f9, #e2e8f0, #f1f5f9)', borderRadius: '8px', margin: '0.9rem 1.25rem 0', backgroundSize: '200%' },

  /* Empty state */
  emptyState: { textAlign: 'center', padding: '4rem 2rem', background: '#fff', borderRadius: '20px', border: '2px dashed #e2e8f0' },
  emptyIcon: { fontSize: '3.5rem', display: 'block', marginBottom: '1rem' },
  emptyTitle: { fontSize: '1.2rem', fontWeight: 700, color: '#0f172a', marginBottom: '0.5rem' },
  emptyDesc: { color: '#64748b', fontSize: '0.9rem', marginBottom: '1.5rem' },
  resetBtn: { padding: '0.65rem 1.4rem', borderRadius: '10px', background: '#2563EB', color: '#fff', border: 'none', fontWeight: 600, fontSize: '0.88rem', cursor: 'pointer', fontFamily: "'Inter', sans-serif" },
};

export default Products;