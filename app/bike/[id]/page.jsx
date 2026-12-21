import { cache } from 'react';
import { notFound } from 'next/navigation';
import BikeClient from '@/components/bike-client';
import { getProduct, getProducts } from '@/lib/products';
import { inr } from '@/lib/format';

const loadProduct = cache(async (id) => getProduct(id));

export async function generateMetadata({ params }) {
  const { id } = await params;
  const product = await loadProduct(id);
  if (!product) return { title: 'Bike not found' };

  return {
    title: `${product.name} — Electric ${product.category}`,
    description: `${product.name}: ${product.range_km} km claimed range, ${product.top_speed} km/h top speed and a ${Number(
      product.battery
    )} kWh battery. Price ${inr(product.price)}. Book a free test ride with NEXRIDE EV.`,
    openGraph: {
      title: `${product.name} · NEXRIDE EV`,
      description: `${product.range_km} km claimed range · ${product.top_speed} km/h · ${Number(product.battery)} kWh. Explore the ${product.name} from ${inr(product.price)}.`,
      images: [{ url: '/img/og-image.jpg', width: 1200, height: 630, alt: product.name }],
    },
  };
}

export default async function BikePage({ params }) {
  const { id } = await params;
  const [product, products] = await Promise.all([loadProduct(id), getProducts()]);
  if (!product) notFound();

  const related = products
    .filter((p) => Number(p.id) !== Number(product.id))
    .sort((a, b) => Number(b.category === product.category) - Number(a.category === product.category))
    .slice(0, 4);

  return <BikeClient id={id} initialProduct={product} related={related} />;
}
