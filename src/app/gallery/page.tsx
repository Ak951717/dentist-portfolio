import { Section, Container } from "@/components/shared/section";
import Image from "next/image";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export const metadata = {
    title: "Smile Gallery | Lumina Dental Clinic",
    description: "View the life-changing results of our dental treatments. Before and after transformations from our actual patients.",
};

const galleryItems = [
    {
        category: "results",
        src: "https://images.unsplash.com/photo-1600170311833-c2cf5280ce49?q=80&w=2070&auto=format&fit=crop",
        title: "Veneers Transformation",
        desc: "Complete smile makeover using custom porcelain veneers.",
    },
    {
        category: "clinic",
        src: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=2070&auto=format&fit=crop",
        title: "Our Consultation Room",
        desc: "A relaxing space where we plan your treatment journey.",
    },
    {
        category: "results",
        src: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?q=80&w=2070&auto=format&fit=crop",
        title: "Whitening Results",
        desc: "Dramatically brighter smiles in a single session.",
    },
    {
        category: "clinic",
        src: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=2000&auto=format&fit=crop",
        title: "Modern Equipment",
        desc: "State-of-the-art technology for precise diagnostics.",
    },
    {
        category: "results",
        src: "https://images.unsplash.com/photo-1559839734-2b71f1536783?q=80&w=2070&auto=format&fit=crop",
        title: "Dental Implants",
        desc: "Seamless integration that looks and feels natural.",
    },
    {
        category: "clinic",
        src: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=1974&auto=format&fit=crop",
        title: "Patient Lounge",
        desc: "Comfort and relaxation while you wait.",
    },
];

export default function GalleryPage() {
    return (
        <div className="pt-10">
            <Section className="pb-8">
                <div className="text-center">
                    <h1 className="mb-6 text-4xl font-extrabold tracking-tight sm:text-5xl">
                        Our <span className="text-primary italic">Smile Gallery</span>
                    </h1>
                    <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
                        Witness the transformations we've achieved for our patients and take
                        a look inside our modern facility.
                    </p>
                </div>
            </Section>

            <Section className="pt-0">
                <Tabs defaultValue="all" className="w-full">
                    <div className="mb-12 flex justify-center">
                        <TabsList className="bg-slate-100 p-1 dark:bg-slate-800">
                            <TabsTrigger value="all" className="px-8">All Images</TabsTrigger>
                            <TabsTrigger value="results" className="px-8">Transformations</TabsTrigger>
                            <TabsTrigger value="clinic" className="px-8">Our Clinic</TabsTrigger>
                        </TabsList>
                    </div>

                    <TabsContent value="all" className="mt-0">
                        <GalleryGrid items={galleryItems} />
                    </TabsContent>
                    <TabsContent value="results" className="mt-0">
                        <GalleryGrid items={galleryItems.filter(item => item.category === "results")} />
                    </TabsContent>
                    <TabsContent value="clinic" className="mt-0">
                        <GalleryGrid items={galleryItems.filter(item => item.category === "clinic")} />
                    </TabsContent>
                </Tabs>
            </Section>
        </div>
    );
}

function GalleryGrid({ items }: { items: typeof galleryItems }) {
    return (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item, i) => (
                <div
                    key={i}
                    className="group relative flex flex-col overflow-hidden rounded-3xl border bg-white dark:bg-slate-900"
                >
                    <div className="relative aspect-[4/3] overflow-hidden">
                        <Image
                            src={item.src}
                            alt={item.title}
                            fill
                            className="object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-black/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                    </div>
                    <div className="p-6">
                        <h3 className="text-lg font-bold text-foreground">{item.title}</h3>
                        <p className="mt-2 text-sm text-muted-foreground">{item.desc}</p>
                    </div>
                </div>
            ))}
        </div>
    );
}
