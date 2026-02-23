import { Section, Container } from "@/components/shared/section";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Sparkles, ShieldCheck, Zap, Smile, ZapIcon as Tooth, Activity, Heart, Clock } from "lucide-react";

export const metadata = {
    title: "Our Services | Lumina Dental Clinic",
    description: "Explore our comprehensive range of dental services, from general checkups to advanced cosmetic procedures.",
};

const services = [
    {
        category: "Preventive Care",
        icon: ShieldCheck,
        items: [
            {
                title: "Routine Cleaning & Exams",
                description: "Professional cleanings and comprehensive exams to maintain your oral health and catch potential issues early.",
                details: "Our cleanings include plaque and tartar removal, polishing, and a thorough inspection of your teeth, gums, and mouth. We use ultrasonic scalers for a gentler experience.",
            },
            {
                title: "Fluoride Treatments",
                description: "Enamel-strengthening treatments to protect against decay and sensitivity.",
                details: "A quick, painless application of professional-grade fluoride that significantly reduces the risk of cavities, especially in children and teens.",
            },
        ],
    },
    {
        category: "Restorative Dentistry",
        icon: Activity,
        items: [
            {
                title: "Dental Implants",
                description: "Permanent, natural-looking tooth replacements that restore function and aesthetics.",
                details: "A multi-step process involving a titanium post that fuses with your jawbone, providing a stable foundation for a custom-crafted crown.",
            },
            {
                title: "Root Canal Therapy",
                description: "Specialized procedures to save infected teeth and eliminate pain.",
                details: "We use advanced rotary endodontics and anesthetic techniques to ensure the procedure is as comfortable as a standard filling.",
            },
        ],
    },
    {
        category: "Cosmetic Procedures",
        icon: Sparkles,
        items: [
            {
                title: "Professional Teeth Whitening",
                description: "Fast-acting whitening systems for a dramatically brighter smile.",
                details: "Choose between our in-office 1-hour power whitening or high-concentration take-home kits for professionally monitored results.",
            },
            {
                title: "Porcelain Veneers",
                description: "Ultra-thin, custom-made shells that perfect your smile's shape, color, and alignment.",
                details: "Veneers are a versatile solution for chips, gaps, or permanent stains, offering a complete smile makeover in just two visits.",
            },
        ],
    },
];

export default function ServicesPage() {
    return (
        <div className="pt-10">
            <Section className="bg-slate-900 pb-24 text-white">
                <div className="text-center">
                    <h1 className="mb-6 text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
                        Comprehensive <span className="text-primary italic">Dental Services</span>
                    </h1>
                    <p className="mx-auto max-w-2xl text-lg text-slate-300">
                        From routine checkups to advanced restorative work, we provide the
                        highest standard of care for every dental need.
                    </p>
                </div>
            </Section>

            <Section className="-mt-16 pt-0">
                <div className="space-y-12">
                    {services.map((group, idx) => (
                        <div key={idx} className="overflow-hidden rounded-3xl border bg-white shadow-lg dark:bg-slate-900">
                            <div className="flex items-center gap-4 bg-slate-50 p-8 dark:bg-slate-800/50">
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-white">
                                    <group.icon className="h-6 w-6" />
                                </div>
                                <h2 className="text-2xl font-bold tracking-tight">{group.category}</h2>
                            </div>

                            <div className="p-8">
                                <Accordion type="single" collapsible className="w-full">
                                    {group.items.map((item, i) => (
                                        <AccordionItem key={i} value={`item-${idx}-${i}`}>
                                            <AccordionTrigger className="text-left py-6 hover:no-underline">
                                                <div className="flex flex-col gap-1">
                                                    <span className="text-xl font-bold">{item.title}</span>
                                                    <span className="text-sm font-normal text-muted-foreground">{item.description}</span>
                                                </div>
                                            </AccordionTrigger>
                                            <AccordionContent className="pb-6">
                                                <div className="flex flex-col gap-6 md:flex-row md:items-center">
                                                    <div className="flex-1 text-base text-muted-foreground leading-relaxed">
                                                        {item.details}
                                                    </div>
                                                    <Button asChild>
                                                        <Link href="/contact">Book for this Service</Link>
                                                    </Button>
                                                </div>
                                            </AccordionContent>
                                        </AccordionItem>
                                    ))}
                                </Accordion>
                            </div>
                        </div>
                    ))}
                </div>
            </Section>

            <Section className="bg-slate-50 dark:bg-slate-900/40">
                <div className="mx-auto max-w-4xl text-center">
                    <Heart className="mx-auto mb-6 h-12 w-12 text-primary" />
                    <h2 className="mb-6 text-3xl font-bold tracking-tight">Need Urgent Care?</h2>
                    <p className="mb-8 text-lg text-muted-foreground">
                        We provide same-day emergency dental appointments for pain relief,
                        broken teeth, and other urgent dental issues.
                    </p>
                    <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
                        <Button size="lg" className="h-14 px-8" asChild>
                            <Link href="tel:+1234567890">Call (555) 123-4567</Link>
                        </Button>
                        <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                            <Clock className="h-4 w-4" /> Available 24/7 for Emergencies
                        </div>
                    </div>
                </div>
            </Section>
        </div>
    );
}
