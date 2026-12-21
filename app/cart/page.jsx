import CartClient from '@/components/cart-client';

export const metadata = {
  title: 'Cart & Checkout',
  description: 'Review your NEXRIDE EV cart and place your order. No online payment — an advisor confirms everything first.',
};

export default function CartPage() {
  return <CartClient />;
}
