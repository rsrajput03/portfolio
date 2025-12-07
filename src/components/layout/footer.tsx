"use client";

import Link from "next/link";
import { Github, Linkedin, Mail, Phone, MapPin } from "lucide-react";
import { personalInfo } from "@/lib/constants";

export function Footer() {
    const currentYear = new Date().getFullYear();

    const socialLinks = [
        {
            name: "GitHub",
            href: personalInfo.github,
            icon: Github,
        },
        {
            name: "LinkedIn",
            href: personalInfo.linkedin,
            icon: Linkedin,
        },
        {
            name: "Email",
            href: `mailto:${personalInfo.email}`,
            icon: Mail,
        },
    ];

    return (
        <footer className="border-t border-border bg-card">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Brand */}
                    <div>
                        <h3 className="text-xl font-bold text-gradient mb-4">
                            {personalInfo.name}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                            {personalInfo.title}
                        </p>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 className="font-semibold mb-4">Contact</h4>
                        <div className="space-y-2 text-sm text-muted-foreground">
                            <div className="flex items-center gap-2">
                                <Mail className="h-4 w-4" />
                                <a
                                    href={`mailto:${personalInfo.email}`}
                                    className="hover:text-foreground transition-colors"
                                >
                                    {personalInfo.email}
                                </a>
                            </div>
                            <div className="flex items-center gap-2">
                                <Phone className="h-4 w-4" />
                                <a
                                    href={`tel:${personalInfo.phone}`}
                                    className="hover:text-foreground transition-colors"
                                >
                                    {personalInfo.phone}
                                </a>
                            </div>
                            <div className="flex items-center gap-2">
                                <MapPin className="h-4 w-4" />
                                <span>{personalInfo.location}</span>
                            </div>
                        </div>
                    </div>

                    {/* Social Links */}
                    <div>
                        <h4 className="font-semibold mb-4">Connect</h4>
                        <div className="flex gap-4">
                            {socialLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="p-2 rounded-lg bg-accent hover:bg-accent/80 transition-all hover:scale-110"
                                    aria-label={link.name}
                                >
                                    <link.icon className="h-5 w-5" />
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Copyright */}
                <div className="mt-8 pt-8 border-t border-border text-center text-sm text-muted-foreground">
                    <p>
                        © {currentYear} {personalInfo.name}. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}
