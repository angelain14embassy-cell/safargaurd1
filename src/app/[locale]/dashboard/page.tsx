'use client';

import dynamic from 'next/dynamic';
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent } from "@/components/ui/card";

const IncidentList = dynamic(() => import('@/components/dashboard/IncidentList').then(mod => mod.IncidentList), {
  ssr: false,
  loading: () => (
    <Card>
      <CardContent className="p-6">
        <div className="space-y-4">
          {[...Array(5)].map((_, i) => <Skeleton key={i} className="h-16 w-full" />)}
        </div>
      </CardContent>
    </Card>
  )
});


export default function DashboardPage() {
  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight font-headline">
          Incident Dashboard
        </h2>
      </div>
      <p className="text-muted-foreground">
        Live feed of all incoming SOS alerts. High priority incidents are marked in red.
      </p>
      <IncidentList />
    </div>
  );
}
