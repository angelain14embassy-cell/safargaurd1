import { IncidentList } from "@/components/dashboard/IncidentList";
import { ShieldAlert } from "lucide-react";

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
