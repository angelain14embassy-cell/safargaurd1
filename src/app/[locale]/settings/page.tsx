
'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { CheckCircle, ShieldCheck } from "lucide-react";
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
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

export default function SettingsPage() {
    const [apaarId, setApaarId] = useState("");
    const [isVerified, setIsVerified] = useState(false);
    const { toast } = useToast();
    const [is2faEnabled, setIs2faEnabled] = useState(false);
    const [dialogStep, setDialogStep] = useState(1);
    const [phoneNumber, setPhoneNumber] = useState('');
    const [otp, setOtp] = useState('');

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
    
    const handle2faEnable = () => {
      // Mock sending OTP and email
      if(phoneNumber) {
        setDialogStep(2);
        toast({
          title: "OTP Sent & Email Verification Pending",
          description: `An OTP has been sent to ${phoneNumber}. A verification link has also been sent to your email.`,
        });
      }
    };
    
    const handle2faVerify = () => {
      // Mock OTP verification. In a real app, you'd also check if the email link was clicked.
      if(otp === '123456') {
        setIs2faEnabled(true);
        setDialogStep(1); // Reset dialog
        setPhoneNumber('');
        setOtp('');
        toast({
          title: "2FA Enabled",
          description: "Two-Factor Authentication has been successfully enabled.",
        });
      } else {
        toast({
          variant: "destructive",
          title: "Invalid OTP",
          description: "The OTP you entered is incorrect. Please try again.",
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
                        <Input id="name" defaultValue="gigi" />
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
                    <CardTitle>Notifications</CardTitle>
                    <CardDescription>Manage how you receive notifications.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex flex-row items-center justify-between rounded-lg border p-4">
                        <div className="space-y-0.5">
                            <Label className="text-base">Email Notifications</Label>
                            <p className="text-sm text-muted-foreground">Receive updates about your account and activity.</p>
                        </div>
                        <Switch defaultChecked/>
                    </div>
                    <div className="flex flex-row items-center justify-between rounded-lg border p-4">
                        <div className="space-y-0.5">
                            <Label className="text-base">Push Notifications</Label>
                            <p className="text-sm text-muted-foreground">Get real-time alerts on your mobile device.</p>
                        </div>
                        <Switch defaultChecked/>
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Security</CardTitle>
                    <CardDescription>Manage your security settings.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="current-password">Current Password</Label>
                        <Input id="current-password" type="password" />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="new-password">New Password</Label>
                        <Input id="new-password" type="password" />
                    </div>
                    <Button>Change Password</Button>
                    <Separator/>
                     <div className="flex flex-row items-center justify-between rounded-lg border p-4">
                        <div className="space-y-0.5">
                            <Label className="text-base">Two-Factor Authentication (2FA)</Label>
                            <p className="text-sm text-muted-foreground">Add an extra layer of security to your account.</p>
                        </div>
                        {is2faEnabled ? (
                          <div className="flex items-center gap-2 text-green-600 font-medium">
                              <CheckCircle className="w-5 h-5" />
                              <span>Enabled</span>
                          </div>
                        ) : (
                          <Dialog onOpenChange={(open) => !open && setDialogStep(1)}>
                            <DialogTrigger asChild>
                              <Button variant="outline">Enable</Button>
                            </DialogTrigger>
                            <DialogContent>
                              {dialogStep === 1 && (
                                <>
                                  <DialogHeader>
                                    <DialogTitle>Enable Two-Factor Authentication</DialogTitle>
                                    <DialogDescription>
                                      Enter your phone number to receive a verification code. An email with a verification link will also be sent to your registered email address.
                                    </DialogDescription>
                                  </DialogHeader>
                                  <div className="py-2">
                                    <Label htmlFor="phone">Phone Number</Label>
                                    <Input
                                      id="phone"
                                      placeholder="+1 (555) 123-4567"
                                      value={phoneNumber}
                                      onChange={(e) => setPhoneNumber(e.target.value)}
                                    />
                                  </div>
                                  <DialogFooter>
                                    <Button variant="outline" onClick={() => setDialogStep(1)}>Cancel</Button>
                                    <Button onClick={handle2faEnable}>Send Code</Button>
                                  </DialogFooter>
                                </>
                              )}
                              {dialogStep === 2 && (
                                <>
                                  <DialogHeader>
                                    <DialogTitle>Enter Verification Code</DialogTitle>
                                    <DialogDescription>
                                      Enter the 6-digit code sent to your phone. Remember to also click the verification link sent to your email. For this demo, use '123456' as the OTP.
                                    </DialogDescription>
                                  </DialogHeader>
                                  <div className="py-2">
                                    <Label htmlFor="otp">One-Time Password (OTP)</Label>
                                    <Input
                                      id="otp"
                                      placeholder="123456"
                                      value={otp}
                                      onChange={(e) => setOtp(e.target.value)}
                                    />
                                  </div>
                                  <DialogFooter>
                                     <Button variant="outline" onClick={() => setDialogStep(1)}>Back</Button>
                                    <Button onClick={handle2faVerify}>Verify & Enable</Button>
                                  </DialogFooter>
                                </>
                              )}
                            </DialogContent>
                          </Dialog>
                        )}
                    </div>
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
