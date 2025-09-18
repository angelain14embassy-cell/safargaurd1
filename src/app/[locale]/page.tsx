'use client';
import { SosButton } from "@/components/home/SosButton";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Flame, MapPin, Shield, Trophy, Users, AlertTriangle } from "lucide-react";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { challenges, leaderboard, userBadges, historicalSites } from "@/lib/data";
import { Link } from 'next-intl';
import { HistoricalSiteMap } from "@/components/home/HistoricalSiteMap";
import { TouristHotspotsChart } from "@/components/home/TouristHotspotsChart";
import { useTranslations } from "next-intl";
import { IncidentList } from "@/components/dashboard/IncidentList";

export default function Home() {
  const t = useTranslations('HomePage');

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight font-headline">
          {t('title')}
        </h2>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{t('yourPoints')}</CardTitle>
            <Flame className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1,250</div>
            <p className="text-xs text-muted-foreground">
              +100 since last week
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{t('badgesEarned')}</CardTitle>
            <Trophy className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{userBadges.length}</div>
            <p className="text-xs text-muted-foreground">New: "Explorer"</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              {t('leaderboardRank')}
            </CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">#12</div>
            <p className="text-xs text-muted-foreground">Top 10% of users</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{t('safetyScore')}</CardTitle>
            <Shield className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">98%</div>
            <p className="text-xs text-muted-foreground">Excellent</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="lg:col-span-4">
          <CardHeader>
             <CardTitle className="font-headline flex items-center gap-2">
                <AlertTriangle className="text-destructive" />
                Live Incidents
            </CardTitle>
            <p className="text-sm text-muted-foreground">Real-time SOS alerts from travelers nearby.</p>
          </CardHeader>
          <CardContent className="pl-2">
            <IncidentList />
          </CardContent>
        </Card>
        <Card className="lg:col-span-3 flex flex-col">
          <CardHeader className="pb-4">
            <CardTitle className="font-headline">{t('emergencySOS')}</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-1 flex-col items-center justify-center text-center p-6">
            <p className="mb-4 text-muted-foreground">
              {t('sosDescription')}
            </p>
            <SosButton />
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-1 lg:grid-cols-2">
        <TouristHotspotsChart />
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="font-headline">{t('leaderboard')}</CardTitle>
          </CardHeader>
          <CardContent>
          <div className="space-y-4">
              {leaderboard.slice(0, 4).map((user) => (
                <div key={user.id} className="flex items-center">
                  <span className="font-bold text-lg w-8">{user.rank}</span>
                  <div className="ml-4 flex-1">
                    <p className="text-sm font-medium leading-none">{user.name}</p>
                    <p className="text-sm text-muted-foreground">{user.points} points</p>
                  </div>
                  <Badge variant={user.rank === 1 ? "default" : "secondary"}>{user.badge}</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
