/**
 * Server-side helpers that talk to the PHP API. When the API is not reachable
 * during SSR we return an empty result and the client store retries through
 * the /api proxy in the browser, so the storefront degrades gracefully.
 */
const apiBase = () => (process.env.API_URL || 'http://127.0.0.1:8000').replace(/\/$/, '');

async function fetchJson(path) {
  try {
    const res = await fetch(`${apiBase()}${path}`, {
      cache: 'no-store',
      headers: { Accept: 'application/json' },
      signal: AbortSignal.timeout(3500),
    });
    if (!res.ok) throw new Error(`API responded with ${res.status}`);
    return await res.json();
  } catch {
    return null;
  }
}

export async function getProducts() {
  const data = await fetchJson('/api/index.php?r=products');
  return Array.isArray(data) ? data : [];
}

export async function getProduct(id) {
  const numericId = Number(id);
  if (!Number.isInteger(numericId) || numericId < 1) return null;
  const products = await getProducts();
  return products.find((p) => Number(p.id) === numericId) || null;
}
