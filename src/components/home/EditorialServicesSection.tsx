"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import type { Service } from "@/lib/supabase";

interface ServiceRowData {
  slug: string;
  label: string;
  name: string;
  headline: string;
  description: string;
  thumbnail: string;
  ctaLabel: string;
  href: string;
}

const CANONICAL_ORDER = ["branding-strategy", "ui-ux-design", "software-app-dev"];

const EDITORIAL_MAP: Record<string, Omit<ServiceRowData, "slug" | "name" | "href">> = {
  "branding-strategy": {
    label: "(Brand)",
    headline: "Shaping identities people trust on sight.",
    description:
      "Positioning, visual identity, messaging, and brand guidelines engineered to make your business clear, premium, and impossible to ignore.",
    thumbnail: "/assets/service-brand.jpg",
    ctaLabel: "Explore Branding & Strategy",
  },
  "ui-ux-design": {
    label: "(Design)",
    headline: "Crafting interfaces that feel effortless to use.",
    description:
      "User research, wireframes, design systems, and interactive prototypes — built with obsessive attention to clarity, hierarchy, and flow.",
    thumbnail: "/assets/service-design.jpg",
    ctaLabel: "Explore UI/UX Design",
  },
  "software-app-dev": {
    label: "(Build)",
    headline: "Engineering software built to scale with you.",
    description:
      "Custom websites, web applications, and mobile products architected for speed, reliability, and long-term business growth.",
    thumbnail: "/assets/service-build.jpg",
    ctaLabel: "Explore Software & App Dev",
  },
};

const SCALE_SERVICE_ROW: ServiceRowData = {
  slug: "scale",
  label: "(Scale)",
  name: "Ongoing Support & Growth",
  headline: "Supporting what we build, for the long run.",
  description:
    "Some of the best digital systems keep evolving after launch. We stay on as your partner — optimizing performance, shipping new features, and giving your brand and software room to grow.",
  thumbnail: "/assets/service-scale.jpg",
  ctaLabel: "Partner with us",
  href: "/contact?service=scale-support",
};

interface StickyServiceCardProps {
  item: ServiceRowData;
  index: number;
  total: number;
}

function StickyServiceCard({ item, index, total }: StickyServiceCardProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ["start start", "end start"],
  });

  // Subtle recession as the next card physically slides up over this one (Surce.co feel)
  const isLast = index === total - 1;
  const contentOpacity = useTransform(
    scrollYProgress,
    [0, 0.55, 1],
    isLast ? [1, 1, 1] : [1, 0.72, 0.35]
  );
  const numOpacity = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    isLast ? [1, 1, 1] : [1, 0.65, 0.4]
  );
  const contentY = useTransform(
    scrollYProgress,
    [0, 1],
    isLast ? [0, 0] : [0, -28]
  );

  // Small stepped sticky offset so each stacked card glides over cleanly beneath the navbar
  const stickyTop = 76;

  return (
    <div
      ref={wrapperRef}
      style={{ zIndex: 10 + index, top: stickyTop }}
      className={`sticky w-full bg-white border-t border-[var(--border-strong)] ${
        isLast ? "border-b" : ""
      } shadow-[0_-12px_32px_rgba(0,0,0,0.03)]`}
    >
      <div
        className="section-shell grid grid-cols-[minmax(110px,260px)_minmax(130px,210px)_minmax(0,1fr)] gap-[36px] py-[56px] max-lg:grid-cols-[100px_minmax(0,1fr)] max-lg:gap-x-[24px] max-lg:gap-y-[14px] max-lg:py-[44px] max-sm:grid-cols-1 max-sm:gap-[18px] max-sm:py-[36px] min-h-[calc(100svh-140px)] max-md:min-h-[calc(100svh-120px)] items-start"
      >
        {/* Col 1: Giant Numeral */}
        <motion.div
          style={{ opacity: numOpacity }}
          className="max-lg:row-span-2 max-sm:row-span-1"
        >
          <span className="block text-[clamp(88px,11.5vw,190px)] font-medium leading-[0.82] tracking-[-0.04em] text-[#0b0c0c] select-none">
            {index + 1}
          </span>
        </motion.div>

        {/* Col 2: Parenthetical Label */}
        <motion.div
          style={{ opacity: numOpacity }}
          className="pt-[12px] max-lg:pt-0"
        >
          <span className="block text-[15px] font-semibold text-[#0b0c0c]">
            {item.label}
          </span>
          <span className="block text-[12px] text-[var(--muted)] mt-[4px]">
            {item.name}
          </span>
        </motion.div>

        {/* Col 3: Headline + Rounded Thumbnail + Description + Link */}
        <motion.div
          style={{ opacity: contentOpacity, y: contentY }}
          className="flex flex-col gap-[24px] max-sm:gap-[18px]"
        >
          <h3 className="m-0 text-[clamp(26px,2.8vw,40px)] font-medium leading-[1.14] tracking-[-0.025em] text-[#0b0c0c] max-w-[760px]">
            {item.headline}
          </h3>

          <Link
            href={item.href}
            className="group block w-full max-w-[400px] overflow-hidden rounded-[10px] border border-[var(--border)] bg-[var(--paper)]"
          >
            <img
              src={item.thumbnail}
              alt={item.name}
              className="block w-full aspect-[16/9] object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
            />
          </Link>

          <p className="m-0 max-w-[560px] text-[15px] leading-[1.6] text-[var(--text)]">
            {item.description}
          </p>

          <div>
            <Link
              href={item.href}
              className="editorial-link text-[14px] font-semibold text-[#0b0c0c]"
            >
              {item.ctaLabel} →
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

interface EditorialServicesSectionProps {
  services: Service[];
  eyebrow?: string;
  subtitle?: string;
  className?: string;
}

export function EditorialServicesSection({
  services,
  eyebrow = "OUR SERVICES",
  subtitle = "The systems behind your next level",
  className = "",
}: EditorialServicesSectionProps) {
  // Sort services into canonical 1: Brand, 2: Design, 3: Build order
  const sorted = [...services].sort((a, b) => {
    const ai = CANONICAL_ORDER.indexOf(a.slug);
    const bi = CANONICAL_ORDER.indexOf(b.slug);
    if (ai === -1 && bi === -1) return 0;
    if (ai === -1) return 1;
    if (bi === -1) return -1;
    return ai - bi;
  });

  const rows: ServiceRowData[] = sorted.map((service, idx) => {
    const mapped =
      EDITORIAL_MAP[service.slug] ||
      EDITORIAL_MAP[CANONICAL_ORDER[idx % CANONICAL_ORDER.length]];
    return {
      slug: service.slug,
      name: service.name,
      label: mapped.label,
      headline: mapped.headline,
      description: service.one_liner || mapped.description,
      thumbnail: mapped.thumbnail,
      ctaLabel: mapped.ctaLabel || `Explore ${service.name}`,
      href: `/services/${service.slug}`,
    };
  });

  // Add the 4th (Scale) row unless Supabase already includes one
  if (!rows.some((r) => r.slug === "scale" || r.label === "(Scale)")) {
    rows.push(SCALE_SERVICE_ROW);
  }

  return (
    <section
      id="services"
      className={`w-full pt-[96px] pb-[24px] max-md:pt-[72px] ${className}`}
    >
      {/* Header Row */}
      <div className="section-shell flex items-center justify-between gap-[16px] pb-[28px] max-sm:flex-col max-sm:items-start max-sm:gap-[6px]">
        <span className="text-[12px] font-medium uppercase tracking-[0.08em] text-[var(--muted)]">
          {eyebrow}
        </span>
        <span className="text-[14px] text-[var(--text)]">{subtitle}</span>
      </div>

      {/* Overlapping Sticky Stack Container */}
      <div className="relative w-full">
        {rows.map((item, index) => (
          <StickyServiceCard
            key={item.slug}
            item={item}
            index={index}
            total={rows.length}
          />
        ))}
      </div>
    </section>
  );
}
