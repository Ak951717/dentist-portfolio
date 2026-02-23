import Link from "next/link";
import Image from "next/image";
import { Section } from "@/components/shared/section";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const images = [
    {
        src: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=1974&auto=format&fit=crop",
        alt: "Modern clinic interior",
    },
    {
        src: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=2070&auto=format&fit=crop",
        alt: "Medical professional at work",
    },
    {
        src: "https://images.unsplash.com/photo-1600170311833-c2cf5280ce49?q=80&w=2070&auto=format&fit=crop",
        alt: "Smile transformation result",
    },
    {
        src: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=2070&auto=format&fit=crop",
        alt: "Latest dental technology",
    },
];

export function GalleryPreview() {
    return (
        <Section className="bg-white dark:bg-slate-900">
            <div className="mb-12 flex flex-col items-end justify-between gap-6 md:flex-row md:items-center">
                <div className="max-w-xl text-left">
                    <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                        See the <span className="text-primary italic">Transformation</span>
                    </h2>
                    <p className="text-lg text-muted-foreground">
                        Explore our state-of-the-art facility and witness the amazing results
                        we achieve for our patients every day.
                    </p>
                </div>
                <Button variant="outline" size="lg" asChild className="group">
                    <Link href="/gallery" className="flex items-center gap-2">
                        View Full Gallery
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                </Button>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {images.map((img, i) => (
                    <div
                        key={i}
                        className="group relative aspect-square overflow-hidden rounded-2xl bg-slate-100"
                    >
                        <Image
                            src={img.src}
                            alt={img.alt}
                            fill
                            className="object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                        <div className="absolute bottom-4 left-4 right-4 translate-y-4 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                            <p className="text-sm font-medium text-white">{img.alt}</p>
                        </div>
                    </div>
                ))}
            </div>
        </Section>
    );
}
