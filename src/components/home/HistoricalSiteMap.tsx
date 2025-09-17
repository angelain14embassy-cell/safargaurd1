'use client';

import { useGeolocation } from '@/lib/hooks';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';
import { Skeleton } from '../ui/skeleton';
import { MapPin } from 'lucide-react';

export function HistoricalSiteMap() {
  const { latitude, longitude, error, loading } = useGeolocation();
  const mapImage = PlaceHolderImages.find((p) => p.id === 'map-home');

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
    <div>
      {mapImage && (
        <div className="relative">
          <Image
            src={mapImage.imageUrl}
            alt={mapImage.description}
            data-ai-hint={mapImage.imageHint}
            width={800}
            height={400}
            className="rounded-md"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="flex flex-col items-center">
                <MapPin className="w-8 h-8 text-red-500 animate-bounce" />
                <span className="mt-2 px-3 py-1 bg-black/70 text-white text-sm rounded-md font-semibold">You are here</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
