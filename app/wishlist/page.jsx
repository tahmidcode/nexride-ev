import WishlistClient from '@/components/wishlist-client';

export const metadata = {
  title: 'Wishlist',
  description: 'The NEXRIDE EV bikes you have saved for later, all in one place.',
};

export default function WishlistPage() {
  return <WishlistClient />;
}
