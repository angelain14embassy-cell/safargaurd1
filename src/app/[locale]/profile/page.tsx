
'use client';

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useUserId } from "@/lib/hooks";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { badges, userBadges } from "@/lib/data";
import { QrCode, Trophy } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import QRCode from "react-qr-code";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Label } from "@/components/ui/label";

export default function ProfilePage() {
    const userId = useUserId();
    const avatarImage = PlaceHolderImages.find((p) => p.id === 'avatar-gia');

    return (
        <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
            <h2 className="text-3xl font-bold tracking-tight font-headline">
                My Profile
            </h2>
            <div className="grid gap-4 md:grid-cols-3">
                <Card className="md:col-span-1">
                    <CardContent className="p-6 flex flex-col items-center text-center">
                        <Avatar className="w-24 h-24 mb-4 border-2 border-primary">
                            {avatarImage && <AvatarImage src={avatarImage.imageUrl} alt="User Avatar" />}
                            <AvatarFallback>R</AvatarFallback>
                        </Avatar>
                        <h3 className="text-xl font-semibold font-headline">Rhea</h3>
                        <p className="text-sm text-muted-foreground">Level 8 Traveler</p>
                        
                        <div className="w-full mt-4">
                            <Label htmlFor="level-progress" className="text-xs text-muted-foreground">Next Level Progress</Label>
                            <Progress value={60} id="level-progress" className="h-2 mt-1" />
                            <p className="text-xs text-muted-foreground mt-1">400 points to Level 9</p>
                        </div>
                        
                        <Dialog>
                            <DialogTrigger asChild>
                                <Button variant="ghost" className="mt-2 text-xs text-muted-foreground h-auto p-1">
                                    {userId ? (
                                        <div className="flex items-center gap-2">
                                            <QrCode className="w-4 h-4" />
                                            <span>{userId}</span>
                                        </div>
                                    ) : (
                                        <Skeleton className="h-4 w-32" />
                                    )}
                                </Button>
                            </DialogTrigger>
                            {userId && (
                                <DialogContent className="sm:max-w-md">
                                    <DialogHeader>
                                        <DialogTitle>My Unique ID</DialogTitle>
                                        <DialogDescription>
                                            Share this QR code for secure check-ins and identity verification.
                                        </DialogDescription>
                                    </DialogHeader>
                                    <div className="bg-white p-4 rounded-md flex items-center justify-center">
                                        <QRCode value={userId} size={256} />
                                    </div>
                                    <p className="text-xs text-center text-muted-foreground break-all">{userId}</p>
                                </DialogContent>
                            )}
                        </Dialog>

                        <div className="mt-4 flex gap-2">
                            <Badge>Points: 5600</Badge>
                            <Badge variant="secondary">Rank: #1</Badge>
                        </div>
                    </CardContent>
                </Card>
                <Card className="md:col-span-2">
                    <CardHeader>
                        <CardTitle>My Badges</CardTitle>
                        <CardDescription>Collect badges by completing challenges and checking in.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                            {userBadges.map(badge => (
                                <div key={badge.id} className="flex flex-col items-center text-center p-2 rounded-lg border bg-secondary/30">
                                    <span className="text-4xl">{badge.icon}</span>
                                    <p className="font-semibold text-sm mt-2">{badge.name}</p>
                                    <p className="text-xs text-muted-foreground">{badge.description}</p>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>
            <Card>
                <CardHeader>
                    <CardTitle>Badge Gallery</CardTitle>
                    <CardDescription>All available badges to collect.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                        {badges.map(badge => (
                             <div key={badge.id} className={`flex flex-col items-center text-center p-4 rounded-lg border ${!userBadges.find(b => b.id === badge.id) && 'opacity-30 grayscale'}`}>
                                <span className="text-4xl">{badge.icon}</span>
                                <p className="font-semibold text-sm mt-2">{badge.name}</p>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
