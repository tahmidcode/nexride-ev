import AccountClient from '@/components/account-client';

export const metadata = {
  title: 'Your Account',
  description: 'Log in or create your NEXRIDE EV account to track orders and manage your electric ride.',
};

export default function AccountPage() {
  return <AccountClient />;
}
