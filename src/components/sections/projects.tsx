"use client";

import { AnimatedSection } from "@/components/motion/animated-section";
import { ProjectCard } from "@/components/motion/project-card";
import { projects } from "@/lib/constants";

export function Projects() {
    return (
        <section id="projects" className="py-20 md:py-32 bg-muted/30">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <AnimatedSection>
                    <div className="text-center mb-16">
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
                            Featured Projects
                        </h2>
                        <div className="w-20 h-1 bg-gradient-to-r from-[var(--brand-primary)] to-[var(--brand-secondary)] mx-auto mb-4" />
                        <p className="text-muted-foreground max-w-2xl mx-auto">
                            Showcasing impactful solutions that drive efficiency and innovation
                        </p>
                    </div>
                </AnimatedSection>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
                    {projects.map((project, index) => (
                        <ProjectCard key={project.id} project={project} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
}
