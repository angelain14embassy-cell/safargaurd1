'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { historicalSites } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import { Link } from '@/navigation';
import { useGeolocation } from '@/lib/hooks';
import { haversineDistance } from '@/lib/utils';
import { Skeleton } from '@/components/ui/skeleton';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { MapPin, Filter } from 'lucide-react';
import { useState, useMemo } from 'react';

type FilterValue = 'all' | '100' | '1000';

export default function ExplorePage() {
  const { latitude, longitude, error, loading } = useGeolocation();
  const [filter, setFilter] = useState<FilterValue>('all');

  const filteredSites = useMemo(() => {
    if (loading || !latitude || !longitude) {
      // Return all sites sorted alphabetically if no location
      return historicalSites.sort((a, b) => a.name.localeCompare(b.name));
    }

    const sitesWithDistance = historicalSites.map((site) => ({
      ...site,
      distance: haversineDistance({ latitude, longitude }, site.location),
    }));

    let sortedSites;

    switch (filter) {
      case '100':
        sortedSites = sitesWithDistance.filter(site => site.distance <= 100);
        break;
      case '1000':
        sortedSites = sitesWithDistance.filter(site => site.distance <= 1000);
        break;
      case 'all':
      default:
        sortedSites = sitesWithDistance;
        break;
    }
    
    return sortedSites.sort((a, b) => a.distance - b.distance);

  }, [latitude, longitude, loading, filter]);

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight font-headline">
            Explore Historical Sites
          </h2>
          <p className="text-muted-foreground">
            Discover India's rich heritage, near and far.
          </p>
        </div>
        <div className="flex items-center gap-2">
            <Filter className="w-5 h-5 text-muted-foreground" />
            <Select onValueChange={(value) => setFilter(value as FilterValue)} defaultValue="all">
                <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Filter by distance" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="all">All Sites</SelectItem>
                    <SelectItem value="100">Nearby (&lt; 100 km)</SelectItem>
                    <SelectItem value="1000">Regional (&lt; 1000 km)</SelectItem>
                </SelectContent>
            </Select>
        </div>
      </div>

      {loading && (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[...Array(6)].map((_, i) => (
            <Skeleton key={i} className="h-72 w-full" />
          ))}
        </div>
      )}

      {error && !loading && (
         <Alert variant="destructive">
            <MapPin className="h-4 w-4" />
            <AlertTitle>Location Error</AlertTitle>
            <AlertDescription>
            Could not get your location. Please enable location services in your browser to sort sites by distance.
            </AlertDescription>
        </Alert>
      )}

      {!loading && filteredSites.length > 0 && (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredSites.map((site) => {
            const image = PlaceHolderImages.find((p) => p.id === site.imageId);
            return (
              <Link href={`/explore/${site.id}`} key={site.id}>
                <Card className="overflow-hidden hover:shadow-lg transition-shadow">
                  <CardHeader className="p-0">
                    {image && (
                      <Image
                        src={image.imageUrl}
                        alt={site.name}
                        width={600}
                        height={400}
                        className="w-full h-48 object-cover"
                        data-ai-hint={image.imageHint}
                      />
                    )}
                  </CardHeader>
                  <CardContent className="p-4">
                    <CardTitle className="text-lg font-headline mb-1 flex justify-between items-center">
                        <span>{site.name}</span>
                        {site.distance != null && (
                             <span className="text-sm font-medium text-muted-foreground">{site.distance.toFixed(0)} km</span>
                        )}
                    </CardTitle>
                    <CardDescription className="line-clamp-2">
                      {site.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      )}
      
      {!loading && filteredSites.length === 0 && (
        <Alert>
            <MapPin className="h-4 w-4" />
            <AlertTitle>No Sites Found</AlertTitle>
            <AlertDescription>
                There are no historical sites matching your selected distance filter. Try a wider range.
            </AlertDescription>
        </Alert>
      )}
    </div>
  );
}
