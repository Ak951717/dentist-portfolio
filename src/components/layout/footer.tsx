import Link from "next/link";
import { Container } from "@/components/shared/section";
import { Sparkles, Facebook, Instagram, Twitter, Mail, MapPin, Phone } from "lucide-react";

export function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="border-t bg-slate-50 dark:bg-slate-900/50">
            <Container className="py-12 md:py-20">
                <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">
                    <div className="space-y-6">
                        <Link href="/" className="flex items-center gap-2">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                                <Sparkles className="h-6 w-6" />
                            </div>
                            <span className="text-xl font-bold tracking-tight text-foreground">
                                Lumina<span className="text-primary">Dental</span>
                            </span>
                        </Link>
                        <p className="text-sm leading-relaxed text-muted-foreground">
                            Providing premium dental care with a focus on patient comfort and
                            long-term oral health. Experience the future of dentistry today.
                        </p>
                        <div className="flex items-center gap-4">
                            <Link href="#" className="rounded-full bg-background p-2 text-muted-foreground shadow-sm transition-colors hover:text-primary">
                                <Facebook className="h-5 w-5" />
                            </Link>
                            <Link href="#" className="rounded-full bg-background p-2 text-muted-foreground shadow-sm transition-colors hover:text-primary">
                                <Instagram className="h-5 w-5" />
                            </Link>
                            <Link href="#" className="rounded-full bg-background p-2 text-muted-foreground shadow-sm transition-colors hover:text-primary">
                                <Twitter className="h-5 w-5" />
                            </Link>
                        </div>
                    </div>

                    <div>
                        <h3 className="mb-6 text-sm font-semibold uppercase tracking-wider text-foreground">Quick Links</h3>
                        <ul className="space-y-4">
                            {["Home", "About Us", "Services", "Gallery", "Contact"].map((item) => (
                                <li key={item}>
                                    <Link
                                        href={item === "Home" ? "/" : `/${item.toLowerCase().replace(" ", "-")}`}
                                        className="text-sm text-muted-foreground transition-colors hover:text-primary"
                                    >
                                        {item}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h3 className="mb-6 text-sm font-semibold uppercase tracking-wider text-foreground">Services</h3>
                        <ul className="space-y-4">
                            {["General Dentistry", "Dental Implants", "Teeth Whitening", "Invisalign", "Root Canal"].map((item) => (
                                <li key={item}>
                                    <Link href="/services" className="text-sm text-muted-foreground transition-colors hover:text-primary">
                                        {item}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h3 className="mb-6 text-sm font-semibold uppercase tracking-wider text-foreground">Contact Info</h3>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3">
                                <MapPin className="mt-0.5 h-5 w-5 text-primary" />
                                <span className="text-sm text-muted-foreground">
                                    123 Healing Way, Suite 100<br />
                                    Beverly Hills, CA 90210
                                </span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone className="h-5 w-5 text-primary" />
                                <span className="text-sm text-muted-foreground">(555) 123-4567</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail className="h-5 w-5 text-primary" />
                                <span className="text-sm text-muted-foreground">hello@luminadental.com</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="mt-16 border-t pt-8">
                    <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
                        <p className="text-xs text-muted-foreground">
                            © {currentYear} Lumina Dental Clinic. All rights reserved.
                        </p>
                        <div className="flex gap-8">
                            <Link href="/privacy" className="text-xs text-muted-foreground hover:text-primary underline-offset-4 hover:underline">
                                Privacy Policy
                            </Link>
                            <Link href="/terms" className="text-xs text-muted-foreground hover:text-primary underline-offset-4 hover:underline">
                                Terms of Service
                            </Link>
                        </div>
                    </div>
                </div>
            </Container>
        </footer>
    );
}
