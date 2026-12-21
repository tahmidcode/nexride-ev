export const inr = (n) => `₹${Math.round(Number(n) || 0).toLocaleString('en-IN')}`;

export const discountPercent = (price, mrp) => {
  const p = Number(price) || 0;
  const m = Number(mrp) || 0;
  return m > p ? Math.round((1 - p / m) * 100) : 0;
};

export const todayISO = () => {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
};

export const cx = (...parts) => parts.filter(Boolean).join(' ');

const TAGLINES = {
  'NEXRIDE X1': 'Street flagship',
  'NEXRIDE X2': 'Retro scrambler',
  'NEXRIDE X3': 'Flagship hyper',
  'NEXRIDE R1': 'Sport roadster',
  'NEXRIDE Z1': 'City lite',
  'NEXRIDE S1': 'Smart commuter',
  'NEXRIDE S2': 'Maxi comfort',
  'NEXRIDE S3': 'Retro classic',
};

export const tagline = (p) => TAGLINES[p?.name] || (p?.category === 'Scooter' ? 'Urban scooter' : 'Electric motorcycle');

export const stockInfo = (p) => {
  const stock = Number(p?.stock) || 0;
  if (stock < 1) return { label: 'Sold out', tone: 'text-red-300 border-red-400/30 bg-red-400/10' };
  if (stock <= 3) return { label: `Only ${stock} left`, tone: 'text-amber-200 border-amber-300/30 bg-amber-300/10' };
  return { label: 'In stock', tone: 'text-lime border-lime/30 bg-lime/10' };
};

export const STATUS_LABELS = {
  pending_payment: 'Awaiting payment',
  paid: 'Paid',
  shipped: 'Shipped',
  delivered: 'Delivered',
  cancelled: 'Cancelled',
};

export const statusLabel = (s) => STATUS_LABELS[s] || String(s || '').replace(/_/g, ' ');

export const formatTime = (t) => {
  if (!t) return '';
  const [h, m] = String(t).split(':').map(Number);
  if (Number.isNaN(h)) return t;
  const suffix = h >= 12 ? 'PM' : 'AM';
  const hr = h % 12 || 12;
  return `${hr}:${String(m || 0).padStart(2, '0')} ${suffix}`;
};

export const estimateEmi = (price) => Math.round((Number(price) || 0) / 12);
