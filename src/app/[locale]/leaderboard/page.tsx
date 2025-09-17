
'use client';

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { leaderboard } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { cn } from "@/lib/utils";
import { Trophy, Award } from "lucide-react";

export default function LeaderboardPage() {
    const topThree = leaderboard.slice(0, 3);
    const restOfBoard = leaderboard.slice(3);

    const getTrophyColor = (rank: number) => {
        switch (rank) {
            case 1: return "text-yellow-500";
            case 2: return "text-gray-400";
            case 3: return "text-yellow-700";
            default: return "text-muted-foreground";
        }
    }

    return (
        <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
            <div className="text-center">
                <h2 className="text-3xl font-bold tracking-tight font-headline">
                    Leaderboard
                </h2>
                <p className="text-muted-foreground">See how you rank against other travelers from around the world.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 my-6">
                {topThree.map((user, index) => {
                    const avatar = PlaceHolderImages.find(p => p.id === user.avatar);
                    return (
                        <Card key={user.id} className={cn("relative flex flex-col items-center justify-center p-6 text-center transform transition-transform hover:scale-105", {
                            "order-first md:order-2 md:scale-110 md:hover:scale-115": user.rank === 1,
                            "order-2 md:order-1": user.rank === 2,
                            "order-last": user.rank === 3,
                        })}>
                            <div className="absolute top-2 right-2">
                                <Trophy className={cn("w-6 h-6", getTrophyColor(user.rank))} />
                            </div>
                            <Avatar className="w-20 h-20 mb-3 border-4" style={{ borderColor: getTrophyColor(user.rank)}}>
                                {avatar && <AvatarImage src={avatar.imageUrl} />}
                                <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <p className="font-bold text-lg">{user.name}</p>
                            <p className="text-sm text-muted-foreground">{user.nationality} {user.flag}</p>
                            <p className="text-sm text-muted-foreground mt-1">{user.badge}</p>
                            <p className="text-xl font-semibold mt-2">{user.points.toLocaleString()} pts</p>
                        </Card>
                    )
                })}
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>All Rankings</CardTitle>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead className="w-[80px]">Rank</TableHead>
                                <TableHead>User</TableHead>
                                <TableHead>Nationality</TableHead>
                                <TableHead>Title</TableHead>
                                <TableHead className="text-right">Points</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {restOfBoard.map(user => {
                                const avatar = PlaceHolderImages.find(p => p.id === user.avatar);
                                return (
                                <TableRow key={user.id}>
                                    <TableCell className="font-bold text-base">{user.rank}</TableCell>
                                    <TableCell>
                                        <div className="flex items-center gap-3">
                                            <Avatar className="w-8 h-8">
                                                {avatar && <AvatarImage src={avatar.imageUrl} />}
                                                <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                                            </Avatar>
                                            <span className="font-medium">{user.name}</span>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <div className="flex items-center gap-2">
                                            <span>{user.flag}</span>
                                            <span>{user.nationality}</span>
                                        </div>
                                    </TableCell>
                                    <TableCell>{user.badge}</TableCell>
                                    <TableCell className="text-right font-semibold">{user.points.toLocaleString()}</TableCell>
                                </TableRow>
                            )})}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    )
}
