'use client';

import { AdminNav } from '@/components/admin-nav';
import { useUser } from '@/firebase';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

const adminNavItems = [
    { title: 'Overview', href: '/dashboard/admin' },
    { title: 'Questions', href: '/dashboard/admin/questions' },
    { title: 'Tournaments', href: '/dashboard/admin/tournaments', disabled: true },
    { title: 'Users', href: '/dashboard/admin/users', disabled: true },
    { title: 'Settings', href: '/dashboard/admin/settings', disabled: true },
]

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, isUserLoading, isAdmin } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (!isUserLoading && !isAdmin) {
      router.push('/dashboard');
    }
  }, [user, isUserLoading, isAdmin, router]);

  if (isUserLoading || !isAdmin) {
    return (
      <div className="flex h-full items-center justify-center">
        <p>Loading or unauthorized...</p>
      </div>
    );
  }
  return (
    <div className="space-y-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Admin</h1>
                <p className="text-muted-foreground">
                    Manage your Quizetra application.
                </p>
            </div>
        </div>
      <AdminNav items={adminNavItems} />
      <div>{children}</div>
    </div>
  );
}
