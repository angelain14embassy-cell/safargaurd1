import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { historicalSites } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowLeft, MapPin } from 'lucide-react';
import Image from 'next/image';
import { Link } from '@/navigation';
import { notFound } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { getPlaceHistory } from '@/ai/flows/get-place-history-flow';
import { Skeleton } from '@/components/ui/skeleton';
import { Suspense } from 'react';

async function SiteHistory({ placeName }: { placeName: string }) {
  const { history } = await getPlaceHistory({ placeName });
  return <p className="text-muted-foreground whitespace-pre-line">{history}</p>;
}

export default function SiteDetailPage({ params }: { params: { id: string } }) {
  const site = historicalSites.find((s) => s.id === params.id);

  if (!site) {
    notFound();
  }

  const image = PlaceHolderImages.find((p) => p.id === site.imageId);

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center gap-4 mb-4">
        <Button variant="outline" size="icon" asChild>
          <Link href="/explore">
            <ArrowLeft />
          </Link>
        </Button>
        <h2 className="text-3xl font-bold tracking-tight font-headline">
          {site.name}
        </h2>
      </div>

      <Card className="overflow-hidden">
        {image && (
          <Image
            src={image.imageUrl}
            alt={site.name}
            width={1200}
            height={400}
            className="w-full h-[300px] object-cover"
            data-ai-hint={image.imageHint}
          />
        )}
        <CardHeader>
          <CardTitle>History</CardTitle>
          <CardDescription>
            AI-generated history of {site.name}.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Suspense fallback={<Skeleton className="h-32 w-full" />}>
            <SiteHistory placeName={site.name} />
          </Suspense>
        </CardContent>

        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MapPin className="w-5 h-5 text-muted-foreground" />
            Location Details
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-sm">
            <p>
              <strong>Latitude:</strong> {site.location.latitude}
            </p>
            <p>
              <strong>Longitude:</strong> {site.location.longitude}
            </p>
          </div>
          <Button className="mt-4" asChild>
            <a
              href={`https://www.google.com/maps?q=${site.location.latitude},${site.location.longitude}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              View on Google Maps
            </a>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
