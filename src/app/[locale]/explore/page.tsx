'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { historicalSites } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import { Link } from '@/navigation';
import { useGeolocation } from '@/lib/hooks';
import { haversineDistance } from '@/lib/utils';
import { Skeleton } from '@/components/ui/skeleton';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { MapPin } from 'lucide-react';

export default function ExplorePage() {
  const { latitude, longitude, error, loading } = useGeolocation();

  // Calculate distances and filter sites to be within 1km to 100km
  const nearbySites =
    !loading && latitude && longitude
      ? historicalSites
          .map((site) => ({
            ...site,
            distance: haversineDistance(
              { latitude, longitude },
              site.location
            ),
          }))
          .filter((site) => site.distance >= 1 && site.distance <= 100)
          .sort((a, b) => a.distance - b.distance)
      : [];

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight font-headline">
            Explore Nearby Historical Sites
          </h2>
          <p className="text-muted-foreground">
            Discover historical sites between 1km and 100km away.
          </p>
        </div>
      </div>

      {loading && (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[...Array(6)].map((_, i) => (
            <Skeleton key={i} className="h-72 w-full" />
          ))}
        </div>
      )}

      {error && (
         <Alert variant="destructive">
            <MapPin className="h-4 w-4" />
            <AlertTitle>Location Error</AlertTitle>
            <AlertDescription>
            Could not get your location. Please enable location services in your browser to see nearby historical sites.
            </AlertDescription>
        </Alert>
      )}

      {!loading && !error && nearbySites.length > 0 && (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {nearbySites.map((site) => {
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
                        <span className="text-sm font-medium text-muted-foreground">{site.distance.toFixed(1)} km away</span>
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
      
      {!loading && !error && nearbySites.length === 0 && (
        <Alert>
            <MapPin className="h-4 w-4" />
            <AlertTitle>No Sites Found Nearby</AlertTitle>
            <AlertDescription>
                There are no historical sites from our list within 100km of your current location.
            </AlertDescription>
        </Alert>
      )}
    </div>
  );
}
