import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowUpRight } from "lucide-react";

const resources = [
  { name: 'LinkedIn', url: 'https://linkedin.com', description: 'The world\'s largest professional network.' },
  { name: 'GitHub', url: 'https://github.com', description: 'A platform for developers to host and review code.' },
  { name: 'Behance', url: 'https://www.behance.net/', description: 'Showcase and discover your creative work.' },
  { name: 'Medium', url: 'https://medium.com/', description: 'Share your expertise through articles and stories.' },
];

export function ResourceGuide() {
    return (
        <section className="w-full py-12 md:py-24 bg-card/50">
            <div className="container mx-auto px-4 md:px-6 text-center">
                <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-4xl md:text-5xl">Build Your Professional Profile</h2>
                <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed mt-4">
                    A strong online presence is crucial. Use these platforms to showcase your skills and build your portfolio.
                </p>
                <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {resources.map((resource) => (
                        <a href={resource.url} target="_blank" rel="noopener noreferrer" key={resource.name} className="group block">
                           <Card className="h-full text-left transition-all duration-300 ease-in-out group-hover:shadow-lg group-hover:-translate-y-2 group-hover:border-primary">
                                <CardHeader>
                                    <div className="flex justify-between items-start">
                                        <CardTitle>{resource.name}</CardTitle>
                                        <ArrowUpRight className="h-5 w-5 text-muted-foreground transition-transform group-hover:text-primary group-hover:rotate-45" />
                                    </div>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-sm text-muted-foreground">{resource.description}</p>
                                </CardContent>
                            </Card>
                        </a>
                    ))}
                </div>
            </div>
        </section>
    );
}
