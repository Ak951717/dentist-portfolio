import { Section } from "@/components/shared/section";
import { Button } from "@/components/ui/button";
import { MapPin, Phone, Mail, Clock, ExternalLink } from "lucide-react";
import Link from "next/link";

export function LocationPreview() {
    return (
        <Section className="bg-slate-50 dark:bg-slate-900/40">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
                <div className="flex flex-col justify-center space-y-8">
                    <div>
                        <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                            Visit Our <span className="text-primary italic">Clinic</span>
                        </h2>
                        <p className="text-lg text-muted-foreground">
                            Conveniently located in the heart of Beverly Hills. Our clinic is designed
                            to provide a relaxing environment from the moment you arrive.
                        </p>
                    </div>

                    <div className="space-y-6">
                        <div className="flex items-start gap-4">
                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-primary shadow-sm dark:bg-slate-800">
                                <MapPin className="h-6 w-6" />
                            </div>
                            <div>
                                <h3 className="text-lg font-semibold text-foreground">Our Address</h3>
                                <p className="text-muted-foreground">123 Healing Way, Suite 100, Beverly Hills, CA 90210</p>
                                <Link
                                    href="https://maps.google.com"
                                    className="mt-2 inline-flex items-center text-sm font-medium text-primary hover:underline"
                                >
                                    Get Directions <ExternalLink className="ml-1 h-3 w-3" />
                                </Link>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-primary shadow-sm dark:bg-slate-800">
                                <Clock className="h-6 w-6" />
                            </div>
                            <div>
                                <h3 className="text-lg font-semibold text-foreground">Clinic Hours</h3>
                                <div className="grid grid-cols-2 gap-x-8 text-sm text-muted-foreground">
                                    <span>Mon - Fri:</span> <span>9:00 AM - 6:00 PM</span>
                                    <span>Saturday:</span> <span>10:00 AM - 4:00 PM</span>
                                    <span>Sunday:</span> <span>Closed</span>
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-wrap gap-4 pt-4">
                            <Button asChild className="h-12 px-8">
                                <Link href="/contact" className="flex items-center gap-2">
                                    <Calendar className="h-4 w-4" /> Book Appointment
                                </Link>
                            </Button>
                            <Button variant="outline" asChild className="h-12 px-8">
                                <Link href="tel:+1234567890" className="flex items-center gap-2">
                                    <Phone className="h-4 w-4" /> Contact Us
                                </Link>
                            </Button>
                        </div>
                    </div>
                </div>

                <div className="relative overflow-hidden rounded-3xl bg-slate-200 shadow-2xl dark:bg-slate-800 lg:h-[500px]">
                    {/* In a real project, this would be a Google Maps iframe or component */}
                    <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
                        <div
                            className="h-full w-full opacity-60 grayscale hover:grayscale-0 transition-all duration-700"
                            style={{
                                backgroundImage: "url('https://images.unsplash.com/photo-1524660958101-74a660a604c1?q=80&w=2070&auto=format&fit=crop')",
                                backgroundPosition: "center",
                                backgroundSize: "cover",
                            }}
                        />
                        <div className="absolute flex flex-col items-center gap-4 text-center">
                            <div className="flex h-16 w-16 animate-bounce items-center justify-center rounded-full bg-primary text-white shadow-xl">
                                <MapPin className="h-8 w-8" />
                            </div>
                            <div className="rounded-xl bg-white/90 p-4 text-slate-900 shadow-lg backdrop-blur-md">
                                <p className="text-sm font-bold">Lumina Dental Clinic</p>
                                <p className="text-xs">Beverly Hills, CA 90210</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Section>
    );
}

function Calendar({ className }: { className?: string }) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={className}
        >
            <rect width="18" height="18" x="3" y="4" rx="2" ry="2" /><line x1="16" x2="16" y1="2" y2="6" /><line x1="8" x2="8" y1="2" y2="6" /><line x1="3" x2="21" y1="10" y2="10" />
        </svg>
    );
}
