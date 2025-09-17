import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { leaderboard } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { cn } from "@/lib/utils";
import { Trophy } from "lucide-react";

export default function LeaderboardPage() {
    return (
        <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
            <h2 className="text-3xl font-bold tracking-tight font-headline">
                Leaderboard
            </h2>
            <p className="text-muted-foreground">See how you rank against other travelers.</p>

            <Card>
                <CardHeader>
                    <CardTitle>Top Travelers</CardTitle>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead className="w-[80px]">Rank</TableHead>
                                <TableHead>User</TableHead>
                                <TableHead>Title</TableHead>
                                <TableHead>Nationality</TableHead>
                                <TableHead className="text-right">Points</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {leaderboard.map(user => {
                                const avatar = PlaceHolderImages.find(p => p.id === user.avatar);
                                return (
                                <TableRow key={user.id} className={cn(user.name === 'Gia' && 'bg-secondary')}>
                                    <TableCell className="font-bold text-lg">
                                        <div className="flex items-center gap-2">
                                            {user.rank <= 3 && <Trophy className={cn("w-5 h-5", {
                                                "text-yellow-500": user.rank === 1,
                                                "text-gray-400": user.rank === 2,
                                                "text-yellow-700": user.rank === 3,
                                            })} />}
                                            <span>{user.rank}</span>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <div className="flex items-center gap-3">
                                            <Avatar>
                                                {avatar && <AvatarImage src={avatar.imageUrl} />}
                                                <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                                            </Avatar>
                                            <span className="font-medium">{user.name}</span>
                                        </div>
                                    </TableCell>
                                    <TableCell>{user.badge}</TableCell>
                                    <TableCell>{user.nationality}</TableCell>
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
