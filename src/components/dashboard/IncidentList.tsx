'use client';

import { useState, useEffect } from "react";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { MapPin, Bot, Users, Phone, RefreshCw } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { cn } from "@/lib/utils";
import { EmergencyContact } from "@/lib/data";
import { getIncidents } from "@/app/actions";
import { Alert, AlertTitle, AlertDescription } from "../ui/alert";


type Incident = {
  id: string;
  userId: string;
  latitude: number;
  longitude: number;
  timestamp: string;
  priority: 'high' | 'medium' | 'low';
  isPotentialFalseAlarm: boolean;
  recommendation: string;
  reasoning: string;
  emergencyContacts: EmergencyContact[];
  responsiveTeam: {
    name: string;
    address: string;
    contact: string;
  };
};

const PriorityBadge = ({ priority }: { priority: Incident['priority'] }) => {
  const priorityClasses = {
    high: "bg-red-500 hover:bg-red-500/90 text-white",
    medium: "bg-yellow-500 hover:bg-yellow-500/90 text-black",
    low: "bg-green-500 hover:bg-green-500/90 text-white",
  };
  return <Badge className={cn("capitalize", priorityClasses[priority] || "bg-gray-500")}>{priority}</Badge>;
};

const StatusIndicator = ({ priority }: { priority: Incident['priority'] }) => {
    const indicatorClasses = {
        high: "bg-red-500",
        medium: "bg-yellow-500",
        low: "bg-green-500",
      };
    return <div className={cn("w-3 h-3 rounded-full animate-pulse", indicatorClasses[priority])}></div>
}

export function IncidentList() {
  const [incidents, setIncidents] = useState<Incident[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchIncidents = async () => {
    setLoading(true);
    setError(null);
    try {
        const result = await getIncidents();
        if (result.success && result.incidents) {
            setIncidents(result.incidents);
        } else {
            setError(result.message || "Failed to fetch incidents");
        }
    } catch (e) {
        setError("An unexpected error occurred.");
    } finally {
        setLoading(false);
    }
  }

  useEffect(() => {
    fetchIncidents();
  }, []);

  if (loading) {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Incidents</CardTitle>
                <CardDescription>Loading live feed of recent SOS incidents.</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
                <div className="space-y-4">
                    {[...Array(5)].map((_, i) => <Skeleton key={i} className="h-16 w-full" />)}
                </div>
            </CardContent>
        </Card>
    )
  }
  
  if (error) {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Incidents</CardTitle>
            </CardHeader>
            <CardContent>
                <Alert variant="destructive">
                    <AlertTitle>Error</AlertTitle>
                    <AlertDescription>{error}</AlertDescription>
                </Alert>
            </CardContent>
        </Card>
    );
  }


  return (
    <Card>
        <CardHeader className="flex flex-row items-center justify-between">
            <div>
                <CardTitle>Incidents</CardTitle>
                <CardDescription>Live feed of recent SOS incidents.</CardDescription>
            </div>
            <Button variant="outline" size="sm" onClick={fetchIncidents} disabled={loading}>
                <RefreshCw className={cn("h-4 w-4 mr-2", loading && "animate-spin")} />
                Refresh
            </Button>
        </CardHeader>
        <CardContent>
            {incidents.length === 0 ? (
                 <div className="p-10 text-center text-muted-foreground">
                    <p>No incidents reported yet. The dashboard is live and will update automatically when an SOS is triggered.</p>
                </div>
            ) : (
                <Accordion type="single" collapsible className="w-full space-y-2">
                    {incidents.map((incident) => (
                        <AccordionItem value={incident.id} key={incident.id} className="border rounded-md px-4">
                            <AccordionTrigger>
                                <div className="flex items-center gap-4 text-sm w-full">
                                    <StatusIndicator priority={incident.priority} />
                                    <div className="flex-1 text-left">
                                        <p className="font-semibold">{incident.userId.substring(0, 15)}...</p>
                                        <p className="text-muted-foreground">{new Date(incident.timestamp).toLocaleString()}</p>
                                    </div>
                                    <div className="flex-1">
                                        <PriorityBadge priority={incident.priority} />
                                    </div>
                                    <div className="flex-1">
                                        {incident.isPotentialFalseAlarm ? <Badge variant="outline">False Alarm?</Badge> : <Badge variant="secondary">Verified</Badge>}
                                    </div>
                                </div>
                            </AccordionTrigger>
                            <AccordionContent>
                                <div className="p-4 grid grid-cols-1 md:grid-cols-3 gap-6 text-sm bg-muted/30 rounded-md">
                                    <div className="md:col-span-1">
                                        <h4 className="font-semibold flex items-center gap-2 mb-2"><Bot/> AI Analysis</h4>
                                        <p className="text-muted-foreground"><strong className="text-foreground">Recommendation:</strong> {incident.recommendation}</p>
                                        <p className="text-muted-foreground mt-1"><strong className="text-foreground">Reasoning:</strong> {incident.reasoning}</p>
                                        <Button variant="outline" size="sm" asChild className="mt-4">
                                            <a href={`https://www.google.com/maps?q=${incident.latitude},${incident.longitude}`} target="_blank" rel="noopener noreferrer">
                                                <MapPin className="mr-2 h-4 w-4" /> View Location
                                            </a>
                                        </Button>
                                    </div>
                                    <div className="md:col-span-1">
                                        <h4 className="font-semibold flex items-center gap-2 mb-2"><Phone/> Emergency Contacts</h4>
                                        <div className="space-y-2">
                                            {incident.emergencyContacts?.map(contact => (
                                                <div key={contact.id}>
                                                    <p className="text-foreground font-medium">{contact.name} <span className="text-muted-foreground">({contact.relationship})</span></p>
                                                    <p className="text-muted-foreground">{contact.phone}</p>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                    <div className="md:col-span-1">
                                        <h4 className="font-semibold flex items-center gap-2 mb-2"><Users/> Responsive Team</h4>
                                        {incident.responsiveTeam ? (
                                            <>
                                                <p className="text-foreground font-medium">{incident.responsiveTeam.name}</p>
                                                <p className="text-muted-foreground">{incident.responsiveTeam.address}</p>
                                                <p className="text-muted-foreground">Contact: {incident.responsiveTeam.contact}</p>
                                            </>
                                        ) : (
                                            <p className="text-muted-foreground">No responsive team information available.</p>
                                        )}
                                    </div>
                                </div>
                            </AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>
            )}
        </CardContent>
    </Card>
  );
}
