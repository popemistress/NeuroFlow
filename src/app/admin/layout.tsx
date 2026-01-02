import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Admin Dashboard - NeuroFlow',
  description: 'Admin panel for managing users and tracking metrics',
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
