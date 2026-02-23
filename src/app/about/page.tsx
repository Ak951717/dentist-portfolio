import { Section, Container } from "@/components/shared/section";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { CheckCircle2, Award, Users, GraduationCap } from "lucide-react";

export const metadata = {
    title: "About Us | Lumina Dental Clinic",
    description: "Learn about our expert team, our mission, and why we are the leading dental clinic in Beverly Hills.",
};

export default function AboutPage() {
    return (
        <div className="pt-10">
            <Section className="pb-8">
                <div className="grid grid-cols-1 gap-16 lg:grid-cols-2">
                    <div className="relative aspect-[4/5] overflow-hidden rounded-3xl lg:aspect-auto">
                        <Image
                            src="https://images.unsplash.com/photo-1559839734-2b71f1536783?q=80&w=2070&auto=format&fit=crop"
                            alt="Our lead dentist"
                            fill
                            className="object-cover"
                        />
                        <div className="absolute bottom-8 left-8 right-8 rounded-2xl bg-white/90 p-6 backdrop-blur-md dark:bg-slate-900/90">
                            <p className="text-xl font-bold text-foreground">Dr. Sarah Mitchell</p>
                            <p className="text-sm text-primary font-medium">Lead Clinician & Founder</p>
                        </div>
                    </div>

                    <div className="flex flex-col justify-center">
                        <h2 className="mb-6 text-sm font-bold uppercase tracking-widest text-primary">About Our Clinic</h2>
                        <h1 className="mb-8 text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl">
                            Setting New Standards in <span className="text-primary italic">Modern Dentistry</span>
                        </h1>
                        <p className="mb-6 text-lg text-muted-foreground">
                            Founded in 2010, Lumina Dental has been at the forefront of dental innovation in Beverly Hills.
                            Our mission is to provide world-class dental care in a comfortable, technology-driven environment.
                        </p>
                        <p className="mb-8 text-lg text-muted-foreground">
                            We believe that every patient deserves a personalized approach. Whether you're here for
                            a routine checkup or a full smile transformation, our team is dedicated to
                            making your experience exceptional.
                        </p>

                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            {[
                                "Advanced Digital Imaging",
                                "Compassionate Patient Care",
                                "Expert Cosmetic Specialists",
                                "State-of-the-art Sterilization",
                                "Flexible Financing Options",
                                "Emergency Dental Services",
                            ].map((item, i) => (
                                <div key={i} className="flex items-center gap-3">
                                    <CheckCircle2 className="h-5 w-5 text-primary" />
                                    <span className="text-sm font-medium text-foreground">{item}</span>
                                </div>
                            ))}
                        </div>

                        <div className="mt-10">
                            <Button size="lg" asChild>
                                <Link href="/contact">Book an Initial Consultation</Link>
                            </Button>
                        </div>
                    </div>
                </div>
            </Section>

            <Section className="bg-slate-50 dark:bg-slate-900/40">
                <div className="mb-16 text-center">
                    <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Our Credentials</h2>
                    <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
                        Our team consists of highly trained professionals who stay updated with the latest
                        advancements in dental science.
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
                    {[
                        {
                            icon: Award,
                            title: "Board Certified",
                            description: "All our practitioners are fully board-certified in their respective specialties.",
                        },
                        {
                            icon: GraduationCap,
                            title: "Ivy League Trained",
                            description: "Our lead doctors are graduates of the nation's top dental programs.",
                        },
                        {
                            icon: Users,
                            title: "15+ Years Experience",
                            description: "Collectively, our senior staff brings over a decade of clinical excellence.",
                        },
                    ].map((item, i) => (
                        <div key={i} className="rounded-2xl bg-white p-8 shadow-sm transition-shadow hover:shadow-md dark:bg-slate-800">
                            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary">
                                <item.icon className="h-7 w-7" />
                            </div>
                            <h3 className="mb-3 text-xl font-bold">{item.title}</h3>
                            <p className="text-muted-foreground">{item.description}</p>
                        </div>
                    ))}
                </div>
            </Section>
        </div>
    );
}
