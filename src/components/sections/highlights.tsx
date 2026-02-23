"use client";

import { Section } from "@/components/shared/section";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Stethoscope, ShieldCheck, Sparkles, Smile, Zap, Activity } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

const services = [
    {
        title: "Teeth Whitening",
        description: "Professional whitening treatments that remove deep stains and brighten your smile in a single session.",
        icon: Sparkles,
        badge: "Most Popular",
    },
    {
        title: "Dental Implants",
        description: "State-of-the-art restorative solutions for missing teeth that look, feel, and function like natural teeth.",
        icon: Zap,
        badge: "Specialized",
    },
    {
        title: "Braces & Invisalign",
        description: "Modern orthodontic treatments to straighten your teeth with comfort and precision.",
        icon: ShieldCheck,
    },
    {
        title: "Root Canal",
        description: "Painless procedures to save damaged teeth and restore your oral health with expert care.",
        icon: Activity,
    },
    {
        title: "Routine Cleaning",
        description: "Comprehensive preventive care to keep your gums healthy and your smile brilliant.",
        icon: Stethoscope,
    },
    {
        title: "Cosmetic Dentistry",
        description: "Custom smile makeovers designed to enhance your natural beauty and boost your confidence.",
        icon: Smile,
    },
];

export function Highlights() {
    return (
        <Section className="bg-slate-50 dark:bg-slate-900/40">
            <div className="mb-16 text-center">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl"
                >
                    Clinical Excellence, <span className="text-primary">Personalized Care</span>
                </motion.h2>
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="mx-auto max-w-2xl text-lg text-muted-foreground"
                >
                    We offer a full range of premium dental services using the latest technology
                    to ensure the best outcomes for our patients.
                </motion.p>
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                {services.map((service, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1 }}
                    >
                        <Card className="group relative h-full overflow-hidden border-none bg-white shadow-md transition-all hover:-translate-y-1 hover:shadow-xl dark:bg-slate-800">
                            <CardHeader className="relative pb-4">
                                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                                    <service.icon className="h-6 w-6" />
                                </div>
                                {service.badge && (
                                    <Badge variant="secondary" className="absolute right-6 top-6 bg-primary/10 text-primary">
                                        {service.badge}
                                    </Badge>
                                )}
                                <CardTitle className="text-xl">{service.title}</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <CardDescription className="mb-6 text-sm leading-relaxed md:text-base">
                                    {service.description}
                                </CardDescription>
                                <Link
                                    href="/services"
                                    className="inline-flex items-center text-sm font-semibold text-primary transition-colors hover:text-primary/80"
                                >
                                    Learn More
                                    <span className="ml-1 opacity-0 transition-all group-hover:translate-x-1 group-hover:opacity-100">→</span>
                                </Link>
                            </CardContent>
                        </Card>
                    </motion.div>
                ))}
            </div>
        </Section>
    );
}
