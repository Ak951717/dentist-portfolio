"use client";

import { Section, Container } from "@/components/shared/section";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Phone, Mail, MapPin, Clock, Send, MessageSquare, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";

import { useState } from "react";
import { Loader2 } from "lucide-react";

export default function ContactPage() {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsSubmitting(true);

        const formData = new FormData(e.currentTarget);
        const data = {
            name: formData.get("name"),
            email: formData.get("email"),
            phone: formData.get("phone"),
            service: formData.get("service"),
            message: formData.get("message"),
        };

        try {
            const response = await fetch("/api/contact", {
                method: "POST",
                body: JSON.stringify(data),
                headers: {
                    "Content-Type": "application/json",
                },
            });

            if (response.ok) {
                setIsSuccess(true);
                (e.target as HTMLFormElement).reset();
            } else {
                alert("Something went wrong. Please try again.");
            }
        } catch (error) {
            alert("Error sending message. Please check your connection.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="pt-10">
            <Section className="pb-8">
                <div className="text-center">
                    <h1 className="mb-6 text-4xl font-extrabold tracking-tight sm:text-5xl">
                        Let's Start Your <span className="text-primary italic">Smile Journey</span>
                    </h1>
                    <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
                        Have questions or ready to book? Reach out to our team and we'll help
                        you take the first step towards a better smile.
                    </p>
                </div>
            </Section>

            <Section className="pt-0">
                <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
                    {/* Contact Form */}
                    <div className="rounded-3xl border bg-white p-8 shadow-xl dark:bg-slate-900 md:p-12">
                        <div className="mb-8 flex items-center gap-4">
                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                                <MessageSquare className="h-6 w-6" />
                            </div>
                            <div>
                                <h2 className="text-2xl font-bold">Send us a Message</h2>
                                <p className="text-sm text-muted-foreground">We typically respond within 2 hours.</p>
                            </div>
                        </div>

                        {isSuccess ? (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="flex flex-col items-center justify-center space-y-4 py-12 text-center"
                            >
                                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-green-100 text-green-600 dark:bg-green-900/30">
                                    <CheckCircle2 className="h-10 w-10" />
                                </div>
                                <h3 className="text-2xl font-bold">Message Sent!</h3>
                                <p className="text-muted-foreground">
                                    Thank you for reaching out. A member of our team will contact you shortly.
                                </p>
                                <Button variant="outline" onClick={() => setIsSuccess(false)}>Send another message</Button>
                            </motion.div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                                    <div className="space-y-2">
                                        <Label htmlFor="name">Full Name</Label>
                                        <Input id="name" name="name" placeholder="John Doe" required className="h-12 rounded-xl" />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="email">Email Address</Label>
                                        <Input id="email" name="email" type="email" placeholder="john@example.com" required className="h-12 rounded-xl" />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="phone">Phone Number</Label>
                                    <Input id="phone" name="phone" type="tel" placeholder="(555) 000-0000" className="h-12 rounded-xl" />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="service">Interested Service</Label>
                                    <select
                                        id="service"
                                        name="service"
                                        className="flex h-12 w-full rounded-xl border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                    >
                                        <option>General Checkup</option>
                                        <option>Teeth Whitening</option>
                                        <option>Dental Implants</option>
                                        <option>Invisalign</option>
                                        <option>Emergency Service</option>
                                    </select>
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="message">How can we help?</Label>
                                    <Textarea
                                        id="message"
                                        name="message"
                                        placeholder="Tell us about your dental goals..."
                                        className="min-h-[150px] rounded-xl"
                                        required
                                    />
                                </div>

                                <Button
                                    type="submit"
                                    size="lg"
                                    disabled={isSubmitting}
                                    className="h-14 w-full text-base font-bold shadow-lg shadow-primary/20"
                                >
                                    {isSubmitting ? (
                                        <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Sending...</>
                                    ) : (
                                        <><Send className="mr-2 h-4 w-4" /> Book Consultation</>
                                    )}
                                </Button>
                            </form>
                        )}
                    </div>

                    {/* Contact Details & Map */}
                    <div className="flex flex-col justify-between space-y-8">
                        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                            {[
                                {
                                    icon: Phone,
                                    title: "Phone",
                                    value: "(555) 123-4567",
                                    desc: "Mon-Sat 9am-6pm",
                                    link: "tel:+1234567890",
                                },
                                {
                                    icon: Mail,
                                    title: "Email",
                                    value: "hello@luminadental.com",
                                    desc: "24/7 Support",
                                    link: "mailto:hello@luminadental.com",
                                },
                                {
                                    icon: MapPin,
                                    title: "Location",
                                    value: "123 Healing Way",
                                    desc: "Beverly Hills, CA 90210",
                                    link: "https://maps.google.com",
                                },
                                {
                                    icon: Clock,
                                    title: "Emergency",
                                    value: "(555) 911-3344",
                                    desc: "Available 24/7",
                                    link: "tel:+1234567890",
                                },
                            ].map((item, i) => (
                                <motion.a
                                    key={i}
                                    href={item.link}
                                    className="flex flex-col gap-4 rounded-3xl border bg-slate-50 p-6 transition-all hover:bg-primary/5 dark:bg-slate-900/50"
                                    whileHover={{ y: -5 }}
                                >
                                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-primary shadow-sm dark:bg-slate-800">
                                        <item.icon className="h-5 w-5" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold">{item.title}</h3>
                                        <p className="text-sm font-semibold text-primary">{item.value}</p>
                                        <p className="text-xs text-muted-foreground">{item.desc}</p>
                                    </div>
                                </motion.a>
                            ))}
                        </div>

                        <div className="relative flex-1 overflow-hidden rounded-3xl bg-slate-200 shadow-inner dark:bg-slate-800 min-h-[300px]">
                            <div
                                className="absolute inset-0 grayscale hover:grayscale-0 transition-all duration-700"
                                style={{
                                    backgroundImage: "url('https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?q=80&w=2066&auto=format&fit=crop')",
                                    backgroundPosition: "center",
                                    backgroundSize: "cover",
                                }}
                            />
                            <div className="absolute bottom-6 left-6 right-6">
                                <Button variant="secondary" className="w-full bg-white/90 backdrop-blur-md" asChild>
                                    <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer">
                                        Open in Google Maps
                                    </a>
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </Section>
        </div>
    );
}
