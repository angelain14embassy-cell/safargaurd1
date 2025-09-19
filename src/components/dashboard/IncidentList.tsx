'use client';

import { useState, useEffect } from "react";
import { database } from "@/lib/firebase";
import { ref, onValue, query, orderByChild, limitToLast } from "firebase/database";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { MapPin, Bot, Users, Phone } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent } from "../ui/card";
import { cn } from "@/lib/utils";
import { EmergencyContact, responseTeam } from "@/lib/data";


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
                    {[...Array(5)].map((_, i) => <Skeleton key={i} className="h-16 w-full" />)}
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
        <Accordion type="single" collapsible className="w-full">
            <Table>
                <TableHeader>
                <TableRow>
                    <TableHead className="w-[40px]"></TableHead>
                    <TableHead>User ID</TableHead>
                    <TableHead>Timestamp</TableHead>
                    <TableHead>Priority</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right w-[200px]">Actions</TableHead>
                </TableRow>
                </TableHeader>
                <TableBody>
                {incidents.map((incident) => (
                    <AccordionItem value={incident.id} key={incident.id} asChild>
                        <>
                            <TableRow>
                                <TableCell className="px-4"><StatusIndicator priority={incident.priority} /></TableCell>
                                <TableCell>{incident.userId.substring(0, 15)}...</TableCell>
                                <TableCell>{new Date(incident.timestamp).toLocaleString()}</TableCell>
                                <TableCell><PriorityBadge priority={incident.priority} /></TableCell>
                                <TableCell>{incident.isPotentialFalseAlarm ? <Badge variant="outline">False Alarm?</Badge> : <Badge variant="secondary">Verified</Badge>}</TableCell>
                                <TableCell className="text-right">
                                    <Button variant="outline" size="sm" asChild>
                                        <a href={`https://www.google.com/maps?q=${incident.latitude},${incident.longitude}`} target="_blank" rel="noopener noreferrer">
                                            <MapPin className="mr-2 h-4 w-4" /> Location
                                        </a>
                                    </Button>
                                    <AccordionTrigger asChild>
                                        <Button variant="ghost" size="sm" className="ml-2">Details</Button>
                                    </AccordionTrigger>
                                </TableCell>
                            </TableRow>
                            <TableRow>
                                <TableCell colSpan={6} className="p-0 border-b-0">
                                    <AccordionContent>
                                        <div className="p-4 grid grid-cols-1 md:grid-cols-3 gap-4 text-sm bg-muted/50">
                                            <div className="md:col-span-1">
                                                <h4 className="font-semibold flex items-center gap-2 mb-2"><Bot/> AI Analysis</h4>
                                                <p className="text-muted-foreground"><strong className="text-foreground">Recommendation:</strong> {incident.recommendation}</p>
                                                <p className="text-muted-foreground mt-1"><strong className="text-foreground">Reasoning:</strong> {incident.reasoning}</p>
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
                                                <h4 className="font-semibold flex items-center gap-2 mb-2"><Users/> Response Team</h4>
                                                <p className="text-muted-foreground"><strong className="text-foreground">Team:</strong> {responseTeam.name}</p>
                                                <p className="text-muted-foreground"><strong className="text-foreground">Contact:</strong> {responseTeam.contact}</p>
                                                <p className="text-muted-foreground"><strong className="text-foreground">Status:</strong> Dispatched</p>
                                            </div>
                                        </div>
                                    </AccordionContent>
                                </TableCell>
                            </TableRow>
                        </>
                    </AccordionItem>
                ))}
                </TableBody>
            </Table>
        </Accordion>
    </Card>
  );
}
