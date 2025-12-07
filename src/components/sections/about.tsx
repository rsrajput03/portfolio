"use client";

import { motion } from "framer-motion";
import { AnimatedSection } from "@/components/motion/animated-section";
import { Card } from "@/components/ui/card";
import { about, experience } from "@/lib/constants";
import { Briefcase, CheckCircle2 } from "lucide-react";

export function About() {
    return (
        <section id="about" className="py-20 md:py-32 bg-muted/30">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <AnimatedSection>
                    <div className="text-center mb-16">
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
                            About Me
                        </h2>
                        <div className="w-20 h-1 bg-gradient-to-r from-[var(--brand-primary)] to-[var(--brand-secondary)] mx-auto" />
                    </div>
                </AnimatedSection>

                <div className="max-w-4xl mx-auto">
                    {/* Summary */}
                    <AnimatedSection delay={0.1}>
                        <p className="text-lg text-muted-foreground mb-12 text-center">
                            {about.summary}
                        </p>
                    </AnimatedSection>

                    {/* Experience Card */}
                    <AnimatedSection delay={0.2}>
                        <Card className="p-6 mb-12 bg-card border-2">
                            <div className="flex items-start gap-4">
                                <div className="p-3 rounded-lg bg-gradient-to-br from-[var(--brand-primary)] to-[var(--brand-secondary)]">
                                    <Briefcase className="h-6 w-6 text-white" />
                                </div>
                                <div className="flex-1">
                                    <h3 className="text-xl font-semibold mb-1">
                                        {experience.role}
                                    </h3>
                                    <p className="text-muted-foreground mb-2">
                                        {experience.company} • {experience.location}
                                    </p>
                                    <p className="text-sm text-muted-foreground">
                                        {experience.period}
                                    </p>
                                </div>
                            </div>
                        </Card>
                    </AnimatedSection>

                    {/* Highlights Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {about.highlights.map((highlight, index) => (
                            <AnimatedSection key={index} delay={0.3 + index * 0.1}>
                                <motion.div
                                    whileHover={{ y: -4 }}
                                    transition={{ duration: 0.2 }}
                                >
                                    <Card className="p-6 h-full bg-card hover:shadow-lg transition-shadow">
                                        <div className="flex items-start gap-3 mb-3">
                                            <CheckCircle2 className="h-5 w-5 text-[var(--brand-primary)] flex-shrink-0 mt-0.5" />
                                            <h3 className="font-semibold text-lg">
                                                {highlight.title}
                                            </h3>
                                        </div>
                                        <p className="text-muted-foreground text-sm leading-relaxed">
                                            {highlight.description}
                                        </p>
                                    </Card>
                                </motion.div>
                            </AnimatedSection>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
