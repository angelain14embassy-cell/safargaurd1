
'use client';

import { useGeolocation } from '@/lib/hooks';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';
import { Skeleton } from '../ui/skeleton';
import { MapPin } from 'lucide-react';
import { historicalSites } from '@/lib/data';
import { Link } from '@/navigation';
import { Button } from '../ui/button';

export function HistoricalSiteMap() {
  const { latitude, longitude, error, loading } = useGeolocation();
  
  // For demonstration, we'll just show the first few sites.
  // A real implementation would calculate distance and show the nearest ones.
  const nearbySites = historicalSites.slice(0, 3);

  if (loading) {
    return <Skeleton className="w-full h-[400px] rounded-md" />;
  }

  if (error) {
    return (
      <Alert variant="destructive">
        <MapPin className="h-4 w-4" />
        <AlertTitle>Location Error</AlertTitle>
        <AlertDescription>
          Could not get your location. Please enable location services in your browser to see nearby historical sites.
        </AlertDescription>
      </Alert>
    );
  }

  return (
    <div className='space-y-4'>
       <div className="flex items-center justify-between">
          <p className='text-muted-foreground'>Based on your current location.</p>
          <Button variant="outline" size="sm" asChild>
              <Link href="/explore">
                  View All
              </Link>
          </Button>
       </div>
      <div className="grid gap-4">
        {nearbySites.map(site => {
          const image = PlaceHolderImages.find(p => p.id === site.imageId);
          return (
            <Link href={`/explore/${site.id}`} key={site.id}>
              <div className="flex items-center gap-4 p-2 rounded-md hover:bg-secondary transition-colors">
                  {image && (
                    <Image 
                      src={image.imageUrl} 
                      alt={site.name} 
                      width={100} 
                      height={100}
                      className="w-20 h-20 rounded-md object-cover"
                      data-ai-hint={image.imageHint}
                    />
                  )}
                  <div>
                      <p className="font-semibold">{site.name}</p>
                      <p className="text-sm text-muted-foreground line-clamp-2">{site.description}</p>
                  </div>
              </div>
            </Link>
          )
        })}
      </div>
    </div>
  );
}
