'use client';

import { IncidentList } from '@/components/dashboard/IncidentList';
import { LocalNews } from '@/components/dashboard/LocalNews';

export default function DashboardPage() {
  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight font-headline">
          Incidents
        </h2>
      </div>
      <p className="text-muted-foreground">
        Live feed of recent SOS incidents.
      </p>
      <div className="grid gap-4 md:grid-cols-3">
        <div className="md:col-span-2">
            <IncidentList />
        </div>
        <div>
            <LocalNews />
        </div>
      </div>
    </div>
  );
}
