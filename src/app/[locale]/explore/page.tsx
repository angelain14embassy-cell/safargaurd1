import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { historicalSites } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Image from "next/image";
import { Link } from '@/navigation';

export default function ExplorePage() {
    return (
        <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight font-headline">
                        Explore Historical Sites
                    </h2>
                    <p className="text-muted-foreground">Discover the rich history around you.</p>
                </div>
            </div>
            
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {historicalSites.map(site => {
                    const image = PlaceHolderImages.find(p => p.id === site.imageId);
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
                                    <CardTitle className="text-lg font-headline mb-1">{site.name}</CardTitle>
                                    <CardDescription className="line-clamp-2">{site.description}</CardDescription>
                                </CardContent>
                            </Card>
                        </Link>
                    )
                })}
            </div>
        </div>
    );
}
