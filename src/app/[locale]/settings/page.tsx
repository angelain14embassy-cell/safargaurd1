'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { CheckCircle, ShieldCheck, Trash2, UserPlus, Phone } from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { useState, useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import { Skeleton } from "@/components/ui/skeleton";
import { emergencyContacts as initialContacts } from "@/lib/data";

export default function SettingsPage() {
    const [apaarId, setApaarId] = useState("");
    const [isVerified, setIsVerified] = useState(false);
    const { toast } = useToast();
    const [is2faEnabled, setIs2faEnabled] = useState(false);
    const [emailNotifications, setEmailNotifications] = useState(true);
    const [pushNotifications, setPushNotifications] = useState(true);
    const [isClient, setIsClient] = useState(false);
    const [emergencyContacts, setEmergencyContacts] = useState(initialContacts);

    useEffect(() => {
        setIsClient(true);
    }, []);

    const handleVerification = () => {
        // This is a mock verification. In a real app, this would call a backend service.
        if (apaarId === '100387667783') {
            setIsVerified(true);
            toast({
                title: "Success",
                description: "Your APAAR ID has been verified.",
            });
        } else {
            toast({
                variant: "destructive",
                title: "Verification Failed",
                description: "The APAAR ID is incorrect. Please try again.",
            });
        }
    };

    return (
        <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
            <h2 className="text-3xl font-bold tracking-tight font-headline">
                Settings
            </h2>

            <Card>
                <CardHeader>
                    <CardTitle>Account</CardTitle>
                    <CardDescription>Manage your account settings.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="name">Name</Label>
                        <Input id="name" defaultValue="rhea" />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <Input id="email" type="email" defaultValue="jane.doe@example.com" disabled />
                    </div>
                    <Button>Update Account</Button>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Emergency Contacts</CardTitle>
                    <CardDescription>These contacts will be notified in an SOS situation.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    {emergencyContacts.map(contact => (
                        <div key={contact.id} className="flex items-center justify-between rounded-lg border p-4">
                            <div className="flex items-center gap-4">
                                <Phone className="w-5 h-5 text-muted-foreground" />
                                <div>
                                    <p className="font-medium">{contact.name}</p>
                                    <p className="text-sm text-muted-foreground">{contact.relationship} - {contact.phone}</p>
                                </div>
                            </div>
                            <Button variant="ghost" size="icon">
                                <Trash2 className="w-4 h-4 text-destructive" />
                            </Button>
                        </div>
                    ))}
                     <Button variant="outline" className="w-full">
                        <UserPlus className="mr-2 h-4 w-4" />
                        Add Contact
                    </Button>
                </CardContent>
            </Card>
            
            <Card>
                <CardHeader>
                    <CardTitle>Notifications</CardTitle>
                    <CardDescription>Manage how you receive notifications.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex flex-row items-center justify-between rounded-lg border p-4">
                        <div className="space-y-0.5">
                            <Label className="text-base">Email Notifications</Label>
                            <p className="text-sm text-muted-foreground">Receive updates about your account and activity.</p>
                        </div>
                        {isClient ? <Switch checked={emailNotifications} onCheckedChange={setEmailNotifications} /> : <Skeleton className="h-6 w-11" />}
                    </div>
                    <div className="flex flex-row items-center justify-between rounded-lg border p-4">
                        <div className="space-y-0.5">
                            <Label className="text-base">Push Notifications</Label>
                            <p className="text-sm text-muted-foreground">Get real-time alerts on your mobile device.</p>
                        </div>
                        {isClient ? <Switch checked={pushNotifications} onCheckedChange={setPushNotifications} /> : <Skeleton className="h-6 w-11" />}
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Security</CardTitle>
                    <CardDescription>Manage your security settings.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                     <div className="flex flex-row items-center justify-between rounded-lg border p-4">
                        <div className="space-y-0.5">
                            <Label className="text-base">Two-Factor Authentication</Label>
                            <p className="text-sm text-muted-foreground">Add an extra layer of security to your account.</p>
                        </div>
                        {isClient ? <Switch checked={is2faEnabled} onCheckedChange={setIs2faEnabled} /> : <Skeleton className="h-6 w-11" />}
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="current-password">Current Password</Label>
                        <Input id="current-password" type="password" />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="new-password">New Password</Label>
                        <Input id="new-password" type="password" />
                    </div>
                    <Button>Change Password</Button>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Identity Verification</CardTitle>
                    <CardDescription>Connect your DigiLocker account to verify your identity.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="flex flex-row items-center justify-between rounded-lg border p-4 bg-secondary/50">
                       {isVerified ? (
                         <>
                            <div className="space-y-0.5">
                                <Label className="text-base flex items-center gap-2">
                                    <ShieldCheck className="w-5 h-5 text-green-600" />
                                    DigiLocker APAAR ID
                                </Label>
                                <p className="text-sm text-muted-foreground">Your identity is verified with ID: <span className="font-semibold text-foreground">100387667783</span></p>
                            </div>
                            <div className="flex items-center gap-2 text-green-600 font-medium">
                                <CheckCircle className="w-5 h-5" />
                                <span>Connected</span>
                            </div>
                         </>
                       ) : (
                        <>
                            <div className="space-y-0.5">
                                <Label className="text-base flex items-center gap-2">
                                    <ShieldCheck className="w-5 h-5 text-destructive" />
                                    DigiLocker APAAR ID
                                </Label>
                                <p className="text-sm text-muted-foreground">Verify your identity to unlock all features.</p>
                            </div>
                            <AlertDialog>
                                <AlertDialogTrigger asChild>
                                    <Button variant="outline">Verify with DigiLocker</Button>
                                </AlertDialogTrigger>
                                <AlertDialogContent>
                                    <AlertDialogHeader>
                                        <AlertDialogTitle>Verify your APAAR ID</AlertDialogTitle>
                                        <AlertDialogDescription>
                                            Enter your 12-digit APAAR ID from DigiLocker to continue. This is a simulated verification for demo purposes.
                                        </AlertDialogDescription>
                                    </AlertDialogHeader>
                                    <div className="py-2">
                                        <Label htmlFor="apaar-id">APAAR ID</Label>
                                        <Input
                                            id="apaar-id"
                                            placeholder="Enter your 12-digit ID"
                                            value={apaarId}
                                            onChange={(e) => setApaarId(e.target.value)}
                                        />
                                    </div>
                                    <AlertDialogFooter>
                                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                                        <AlertDialogAction onClick={handleVerification}>
                                            Verify
                                        </AlertDialogAction>
                                    </AlertDialogFooter>
                                </AlertDialogContent>
                            </AlertDialog>
                        </>
                       )}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
