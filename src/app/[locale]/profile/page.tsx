
'use client';

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useUserId } from "@/lib/hooks";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { badges, userBadges } from "@/lib/data";
import { Trophy } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

export default function ProfilePage() {
    const userId = useUserId();
    const avatarImage = PlaceHolderImages.find((p) => p.id === 'avatar-1');

    return (
        <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
            <h2 className="text-3xl font-bold tracking-tight font-headline">
                My Profile
            </h2>
            <div className="grid gap-4 md:grid-cols-3">
                <Card className="md:col-span-1">
                    <CardContent className="p-6 flex flex-col items-center text-center">
                        <Avatar className="w-24 h-24 mb-4">
                            {avatarImage && <AvatarImage src={avatarImage.imageUrl} alt="User Avatar" />}
                            <AvatarFallback>G</AvatarFallback>
                        </Avatar>
                        <h3 className="text-xl font-semibold font-headline">gigi</h3>
                        <p className="text-sm text-muted-foreground">Level 5 Traveler</p>
                        <div className="text-xs text-muted-foreground mt-2 break-all">
                            ID: {userId ? userId : <Skeleton className="h-4 w-32 inline-block" />}
                        </div>
                        <div className="mt-4 flex gap-2">
                            <Badge>Points: 1,250</Badge>
                            <Badge variant="secondary">Rank: #12</Badge>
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
                                <div key={badge.id} className="flex flex-col items-center text-center p-2 rounded-lg border">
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
                             <div key={badge.id} className={`flex flex-col items-center text-center p-4 rounded-lg border ${!userBadges.find(b => b.id === badge.id) && 'opacity-40'}`}>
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
