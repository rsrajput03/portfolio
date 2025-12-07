"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";

interface SkillBadgeProps {
    skill: string;
    index: number;
}

export function SkillBadge({ skill, index }: SkillBadgeProps) {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{
                duration: 0.3,
                delay: index * 0.05,
                ease: "easeOut",
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
        >
            <Badge
                variant="secondary"
                className="px-4 py-2 text-sm font-medium cursor-default transition-all hover:shadow-lg hover:shadow-[var(--brand-primary)]/20"
            >
                {skill}
            </Badge>
        </motion.div>
    );
}
