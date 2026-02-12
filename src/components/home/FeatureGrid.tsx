"use client";

import Image from "next/image";
import Section from "@/components/ui/Section";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface FeatureGridProps {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  imageSrc: string;
  isReversed?: boolean;
  linkText?: string;
  linkHref?: string;
}

export default function FeatureGrid({
  id,
  title,
  subtitle,
  description,
  imageSrc,
  isReversed = false,
  linkText = "VIEW MORE",
  linkHref = "#",
}: FeatureGridProps) {
  return (
    <Section id={id} classNameContainer="max-w-7xl">
      <div
        className={cn(
          "flex flex-col gap-12 md:gap-24 items-center",
          isReversed ? "md:flex-row-reverse" : "md:flex-row",
        )}
      >
        {/* Text Content */}
        <div className="flex-1 space-y-8 text-center md:text-left">
          <div className="space-y-4">
            <span className="text-gold tracking-widest text-sm font-medium uppercase">
              {subtitle}
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-light tracking-wide leading-tight">
              {title}
            </h2>
            <div className="w-12 h-[1px] bg-charcoal/30 mx-auto md:mx-0" />
          </div>

          <p className="text-charcoal/80 leading-loose font-light">
            {description}
          </p>

          <Link
            href={linkHref}
            className="group inline-flex items-center gap-2 text-sm tracking-widest border-b border-charcoal/30 pb-1 hover:text-gold hover:border-gold transition-colors"
          >
            {linkText}
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Image Content */}
        <div className="flex-1 w-full relative aspect-[4/3] overflow-hidden group">
          <Image
            src={imageSrc}
            alt={title}
            fill
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>
      </div>
    </Section>
  );
}
