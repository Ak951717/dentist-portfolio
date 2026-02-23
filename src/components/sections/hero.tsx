"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Phone, Calendar, ArrowRight } from "lucide-react";

export function Hero() {
    return (
        <section className="relative flex min-h-[90vh] items-center justify-center overflow-hidden bg-slate-900 pt-20">
            {/* Background Image / Overlay */}
            <div
                className="absolute inset-0 z-0 opacity-40 mix-blend-overlay"
                style={{
                    backgroundImage: "url('/hero.png')",
                    backgroundPosition: "center",
                    backgroundSize: "cover",
                }}
            />

            {/* Gradient Overlay */}
            <div className="absolute inset-0 z-10 bg-gradient-to-b from-slate-900/60 via-slate-900/40 to-slate-900" />

            <div className="container relative z-20 mx-auto px-4 text-center text-white">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="mx-auto max-w-4xl"
                >
                    <div className="mb-6 inline-flex items-center rounded-full border border-white/20 bg-white/10 px-4 py-1.5 backdrop-blur-sm">
                        <span className="text-sm font-medium tracking-wide">✨ Experience Premium Dental Excellence</span>
                    </div>

                    <h1 className="mb-6 text-5xl font-extrabold tracking-tight sm:text-6xl lg:text-7xl">
                        Where Science Meets <span className="text-primary italic">Artistry</span>
                    </h1>

                    <p className="mx-auto mb-10 max-w-2xl text-lg text-slate-300 md:text-xl">
                        Transform your smile with the latest dental technology and a compassionate team dedicated to your comfort and long-term oral health.
                    </p>

                    <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
                        <Button
                            size="lg"
                            className="group h-14 px-8 text-base font-semibold transition-all hover:scale-105"
                            asChild
                        >
                            <Link href="/contact" className="flex items-center gap-2">
                                <Calendar className="h-5 w-5" />
                                Book Your Appointment
                                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                            </Link>
                        </Button>

                        <Button
                            variant="outline"
                            size="lg"
                            className="h-14 border-white/30 bg-white/10 px-8 text-base font-semibold text-white backdrop-blur-md transition-all hover:bg-white/20 hover:scale-105"
                            asChild
                        >
                            <Link href="tel:+1234567890" className="flex items-center gap-2">
                                <Phone className="h-5 w-5" />
                                (555) 123-4567
                            </Link>
                        </Button>
                    </div>

                    <div className="mt-16 grid grid-cols-2 gap-8 md:grid-cols-4">
                        {[
                            { label: "Patient Satisfaction", value: "99%" },
                            { label: "Successful Implants", value: "15k+" },
                            { label: "Years Experience", value: "25+" },
                            { label: "Expert Doctors", value: "10+" },
                        ].map((stat, i) => (
                            <div key={i} className="text-center">
                                <div className="text-2xl font-bold md:text-3xl">{stat.value}</div>
                                <div className="text-xs uppercase tracking-widest text-slate-400 md:text-sm">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>

            {/* Decorative Wave Mask at bottom */}
            <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none">
                <svg fill="currentColor" viewBox="0 0 1200 120" xmlns="http://www.w3.org/2000/svg" className="relative block h-[100px] w-full text-background">
                    <path d="M321.39 56.44c58-10.79 114.16-30.13 172-41.86 82.39-16.72 168.19-17.73 250.45-.39C823.78 31 906.67 72 985.66 92.83c70.05 18.48 146.53 26.09 214.34 3V0H0v27.35a600.21 600.21 0 00321.39 29.09z" />
                </svg>
            </div>
        </section>
    );
}
