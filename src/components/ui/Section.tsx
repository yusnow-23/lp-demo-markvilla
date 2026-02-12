"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
  classNameContainer?: string;
}

export default function Section({
  children,
  className,
  id,
  classNameContainer,
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn("py-20 md:py-32 w-full overflow-hidden", className)}
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-20%" }}
        transition={{ duration: 0.8 }}
        className={cn("container mx-auto px-6", classNameContainer)}
      >
        {children}
      </motion.div>
    </section>
  );
}
