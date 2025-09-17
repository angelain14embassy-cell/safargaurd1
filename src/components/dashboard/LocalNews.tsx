'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Newspaper } from "lucide-react";
import { useGeolocation } from '@/lib/hooks';
import { fetchLocalNews } from '@/app/actions';
import { Skeleton } from '../ui/skeleton';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';
import { AlertCircle } from 'lucide-react';

type NewsItem = {
    title: string;
    link: string;
    source: string;
};

export function LocalNews() {
    const [news, setNews] = useState<NewsItem[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const { latitude, longitude, error: geoError, loading: geoLoading } = useGeolocation();

    useEffect(() => {
        const getNews = async () => {
            if (geoLoading) return;

            if (geoError || latitude === null || longitude === null) {
                setError('Could not get your location to fetch local news.');
                setLoading(false);
                return;
            }

            const result = await fetchLocalNews({ latitude, longitude });
            if (result.success && result.news) {
                setNews(result.news.headlines);
            } else {
                setError(result.message || 'Failed to fetch news.');
            }
            setLoading(false);
        };

        getNews();
    }, [latitude, longitude, geoError, geoLoading]);

    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Newspaper className="w-5 h-5"/>
                    Local News
                </CardTitle>
                <CardDescription>Top headlines for your area.</CardDescription>
            </CardHeader>
            <CardContent>
                {loading ? (
                     <div className="space-y-4">
                        {[...Array(4)].map((_, i) => (
                           <div key={i} className="space-y-2">
                                <Skeleton className="h-4 w-full" />
                                <Skeleton className="h-3 w-1/4" />
                           </div>
                        ))}
                    </div>
                ) : error ? (
                    <Alert variant="destructive">
                        <AlertCircle className="h-4 w-4" />
                        <AlertTitle>Error</AlertTitle>
                        <AlertDescription>{error}</AlertDescription>
                    </Alert>
                ) : (
                    <div className="space-y-4">
                        {news.length > 0 ? news.map((item, index) => (
                            <div key={index}>
                                <a href={item.link} target="_blank" rel="noopener noreferrer" className="font-semibold text-sm hover:underline">
                                    {item.title}
                                </a>
                                <p className="text-xs text-muted-foreground">{item.source}</p>
                            </div>
                        )) : (
                            <p className='text-muted-foreground text-sm'>No local news found for your area.</p>
                        )}
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
