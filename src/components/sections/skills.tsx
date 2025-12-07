"use client";

import { AnimatedSection } from "@/components/motion/animated-section";
import { SkillBadge } from "@/components/motion/skill-badge";
import { skills } from "@/lib/constants";

export function Skills() {
    return (
        <section id="skills" className="py-20 md:py-32">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <AnimatedSection>
                    <div className="text-center mb-16">
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
                            Skills & Technologies
                        </h2>
                        <div className="w-20 h-1 bg-gradient-to-r from-[var(--brand-primary)] to-[var(--brand-secondary)] mx-auto mb-4" />
                        <p className="text-muted-foreground max-w-2xl mx-auto">
                            A comprehensive toolkit for building modern, scalable web applications
                        </p>
                    </div>
                </AnimatedSection>

                <div className="max-w-5xl mx-auto space-y-12">
                    {Object.entries(skills).map(([category, skillList], categoryIndex) => (
                        <AnimatedSection key={category} delay={categoryIndex * 0.1}>
                            <div>
                                <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
                                    <span className="w-2 h-2 rounded-full bg-gradient-to-r from-[var(--brand-primary)] to-[var(--brand-secondary)]" />
                                    {category}
                                </h3>
                                <div className="flex flex-wrap gap-3">
                                    {skillList.map((skill, index) => (
                                        <SkillBadge
                                            key={skill}
                                            skill={skill}
                                            index={index}
                                        />
                                    ))}
                                </div>
                            </div>
                        </AnimatedSection>
                    ))}
                </div>
            </div>
        </section>
    );
}
