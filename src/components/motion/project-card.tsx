"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, TrendingUp } from "lucide-react";

interface ProjectCardProps {
    project: {
        id: number;
        title: string;
        description: string;
        tech: string[];
        highlights: string[];
        impact: string;
        image: string;
    };
    index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{
                duration: 0.5,
                delay: index * 0.1,
                ease: "easeOut",
            }}
            whileHover={{ y: -8 }}
            className="h-full"
        >
            <Card className="h-full overflow-hidden bg-card border-2 hover:border-[var(--brand-primary)]/50 transition-all duration-300 group">
                {/* Project Image/Gradient */}
                <div className="relative h-48 bg-gradient-to-br from-[var(--brand-primary)] to-[var(--brand-secondary)] overflow-hidden">
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-white/90 text-6xl font-bold opacity-20">
                            {String(project.id).padStart(2, "0")}
                        </div>
                    </div>

                    {/* Impact Badge */}
                    <div className="absolute top-4 right-4">
                        <Badge className="bg-white/90 text-[var(--brand-primary)] hover:bg-white flex items-center gap-1">
                            <TrendingUp className="h-3 w-3" />
                            {project.impact}
                        </Badge>
                    </div>
                </div>

                {/* Content */}
                <div className="p-6">
                    <h3 className="text-xl font-bold mb-3 group-hover:text-[var(--brand-primary)] transition-colors">
                        {project.title}
                    </h3>

                    <p className="text-muted-foreground mb-4 text-sm leading-relaxed">
                        {project.description}
                    </p>

                    {/* Tech Stack */}
                    <div className="flex flex-wrap gap-2 mb-4">
                        {project.tech.map((tech) => (
                            <Badge key={tech} variant="secondary" className="text-xs">
                                {tech}
                            </Badge>
                        ))}
                    </div>

                    {/* Highlights */}
                    <ul className="space-y-2 mb-4">
                        {project.highlights.slice(0, 2).map((highlight, idx) => (
                            <li key={idx} className="text-sm text-muted-foreground flex items-start gap-2">
                                <span className="text-[var(--brand-primary)] mt-1">•</span>
                                <span>{highlight}</span>
                            </li>
                        ))}
                    </ul>

                    {/* View More Link */}
                    <motion.button
                        whileHover={{ x: 4 }}
                        className="text-sm font-medium text-[var(--brand-primary)] flex items-center gap-1 group/link"
                    >
                        Learn more
                        <ExternalLink className="h-3 w-3 group-hover/link:translate-x-0.5 transition-transform" />
                    </motion.button>
                </div>
            </Card>
        </motion.div>
    );
}
