'use client';

import { useState, useEffect } from "react";
import { database } from "@/lib/firebase";
import { ref, onValue, query, orderByChild, limitToLast } from "firebase/database";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { MapPin, Bot, Users, Phone } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent } from "../ui/card";
import { cn } from "@/lib/utils";
import { EmergencyContact } from "@/lib/data";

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

  useEffect(() => {
    const incidentsRef = ref(database, 'incidents');
    const recentIncidentsQuery = query(incidentsRef, orderByChild('timestamp'), limitToLast(50));

    const unsubscribe = onValue(recentIncidentsQuery, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const incidentsList: Incident[] = Object.keys(data)
          .map((key) => ({
            id: key,
            ...data[key],
          }))
          .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
        setIncidents(incidentsList);
      }
      setLoading(false);
    }, (error) => {
        console.error(error);
        setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  if (loading) {
    return (
        <Card>
            <CardContent className="p-6">
                <div className="space-y-4">
                    {[...Array(5)].map((_, i) => <Skeleton key={i} className="h-20 w-full" />)}
                </div>
            </CardContent>
        </Card>
    )
  }

  if (incidents.length === 0) {
    return (
        <Card>
            <CardContent className="p-10 text-center text-muted-foreground">
                <p>No incidents reported yet. The dashboard is live and will update automatically.</p>
            </CardContent>
        </Card>
    );
  }

  return (
    <Card>
        <CardContent className="p-4">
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
        </CardContent>
    </Card>
  );
}
