
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Newspaper } from "lucide-react";

const mockNews = [
    {
        title: "Heavy traffic expected downtown due to festival",
        link: "#",
        source: "Local Times",
    },
    {
        title: "Weather alert: High temperatures predicted for the weekend",
        link: "#",
        source: "City Weather Service",
    },
    {
        title: "New metro line opens, connecting airport to city center",
        link: "#",
        source: "Urban Transport Dept.",
    },
    {
        title: "Museum announces free entry on Friday",
        link: "#",
        source: "Cultural Affairs",
    },
];


export function LocalNews() {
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
                <div className="space-y-4">
                    {mockNews.map((item, index) => (
                        <div key={index}>
                            <a href={item.link} target="_blank" rel="noopener noreferrer" className="font-semibold text-sm hover:underline">
                                {item.title}
                            </a>
                            <p className="text-xs text-muted-foreground">{item.source}</p>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
    );
}
