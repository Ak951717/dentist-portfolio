import { Section } from "@/components/shared/section";
import { Star, Quote } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const testimonials = [
    {
        name: "Sarah Johnson",
        role: "Patient since 2021",
        content: "The best dental experience I've ever had. Dr. Sarah and her team are incredibly professional and made me feel at ease from the moment I walked in.",
        rating: 5,
    },
    {
        name: "Michael Chen",
        role: "Cosmetic Patient",
        content: "My smile transformation has boosted my confidence significantly. The attention to detail and personalized care are truly unmatched.",
        rating: 5,
    },
    {
        name: "Emma Williams",
        role: "Regular Checkups",
        content: "Clean, modern clinic with a very welcoming atmosphere. I actually look forward to my dental appointments now. Highly recommend!",
        rating: 5,
    },
];

export function Testimonials() {
    return (
        <Section>
            <div className="mb-16 text-center">
                <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                    What Our Patients <span className="text-primary">Say</span>
                </h2>
                <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
                    Real stories from real patients. Join thousands of satisfied individuals
                    who trust us with their oral health.
                </p>
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
                {testimonials.map((t, i) => (
                    <Card key={i} className="relative border-none bg-slate-50 shadow-none dark:bg-slate-900/50">
                        <CardContent className="p-8">
                            <Quote className="absolute right-8 top-8 h-8 w-8 text-primary/10" />
                            <div className="mb-4 flex gap-1">
                                {[...Array(t.rating)].map((_, i) => (
                                    <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                                ))}
                            </div>
                            <p className="mb-8 text-lg italic leading-relaxed text-muted-foreground">
                                "{t.content}"
                            </p>
                            <div className="border-t pt-6">
                                <div className="font-bold text-foreground">{t.name}</div>
                                <div className="text-sm text-primary">{t.role}</div>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <div className="mt-16 flex items-center justify-center gap-8 border-y bg-white py-12 dark:bg-slate-900">
                <div className="flex flex-col items-center">
                    <div className="text-3xl font-bold text-foreground">4.9/5</div>
                    <div className="text-sm text-muted-foreground">Google Reviews</div>
                </div>
                <div className="h-10 w-px bg-border" />
                <div className="flex flex-col items-center">
                    <div className="text-3xl font-bold text-foreground">10k+</div>
                    <div className="text-sm text-muted-foreground">Happy Patients</div>
                </div>
                <div className="h-10 w-px bg-border" />
                <div className="flex flex-col items-center">
                    <div className="text-3xl font-bold text-foreground">20+</div>
                    <div className="text-sm text-muted-foreground">Awards Won</div>
                </div>
            </div>
        </Section>
    );
}
