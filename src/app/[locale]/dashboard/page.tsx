'use client';

import { LocalNews } from '@/components/dashboard/LocalNews';

export default function DashboardPage() {
  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight font-headline">
          Local News
        </h2>
      </div>
      <p className="text-muted-foreground">
        Live feed of recent local news for your current area.
      </p>
      <div className="grid gap-4">
        <LocalNews />
      </div>
    </div>
  );
}
