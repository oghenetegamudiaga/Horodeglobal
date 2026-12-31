import React from "react";
import type { Metadata } from "next";
import { EyebrowLabel } from "@/components/ui/EyebrowLabel";
import { Button } from "@/components/ui/Button";
import { EditorialServicesSection } from "@/components/home/EditorialServicesSection";
import { Reveal } from "@/components/ui/Reveal";
import { supabase, Service, getSiteContentMap, DEFAULT_SITE_CONTENT } from "@/lib/supabase";

export const metadata: Metadata = {
  title: "Our Services | Horode Design Studio",
  description:
    "Explore our strategic branding, UI/UX design, and custom software & app development services built to make your business visible, trusted, and scalable.",
};

const defaultServices: Service[] = [
  {
    id: "1",
    slug: "branding-strategy",
    name: "Branding & Strategy",
    one_liner:
      "Positioning, visual identity, messaging, and brand guidelines engineered to make your business clear, premium, and impossible to ignore.",
    icon: "Sparkles",
    icon_type: "lucide",
    image_url: null,
    sort_order: 1,
  },
  {
    id: "2",
    slug: "ui-ux-design",
    name: "UI/UX Design",
    one_liner:
      "User research, wireframes, design systems, and interactive prototypes — built with obsessive attention to clarity, hierarchy, and flow.",
    icon: "LayoutGrid",
    icon_type: "lucide",
    image_url: null,
    sort_order: 2,
  },
  {
    id: "3",
    slug: "software-app-dev",
    name: "Software & App Dev",
    one_liner:
      "Custom websites, web applications, and mobile products architected for speed, reliability, and long-term business growth.",
    icon: "Code2",
    icon_type: "lucide",
    image_url: null,
    sort_order: 3,
  },
];

async function getServices(): Promise<Service[]> {
  try {
    if (
      !process.env.NEXT_PUBLIC_SUPABASE_URL ||
      process.env.NEXT_PUBLIC_SUPABASE_URL.includes("placeholder")
    ) {
      return defaultServices;
    }
    const { data, error } = await supabase
      .from("services")
      .select("*")
      .order("sort_order", { ascending: true });

    if (error || !data || data.length === 0) {
      return defaultServices;
    }
    return data;
  } catch {
    return defaultServices;
  }
}

export default async function ServicesPage() {
  const [services, content] = await Promise.all([
    getServices(),
    getSiteContentMap(),
  ]);

  const introEyebrow = content.services_intro_eyebrow || DEFAULT_SITE_CONTENT.services_intro_eyebrow;
  const introHeading = content.services_intro_heading || DEFAULT_SITE_CONTENT.services_intro_heading;
  const introSubhead = content.services_intro_subhead || DEFAULT_SITE_CONTENT.services_intro_subhead;
  const ctaTitle = content.services_cta_title || DEFAULT_SITE_CONTENT.services_cta_title;
  const ctaText = content.services_cta_text || DEFAULT_SITE_CONTENT.services_cta_text;

  return (
    <main className="py-[72px] max-sm:py-[44px]">
      {/* Header Section */}
      <Reveal as="section" className="services-header section-shell text-center">
        <EyebrowLabel className="mx-auto mb-[20px]">
          {introEyebrow}
        </EyebrowLabel>
        <h1 className="max-w-[780px] mx-auto m-0 text-[clamp(38px,4.8vw,64px)] max-sm:text-[34px] font-bold leading-[1.08] tracking-[-0.03em] text-[#0b0c0c]">
          {introHeading}
        </h1>
        <p className="max-w-[580px] mx-auto mt-[20px] mb-0 text-[var(--text)] text-[17px] max-sm:text-[15px] leading-[1.5]">
          {introSubhead}
        </p>
      </Reveal>

      {/* Surce-style Numbered Services Rows */}
      <EditorialServicesSection
        services={services}
        eyebrow="CAPABILITIES"
        subtitle="Scroll to explore how we work"
        className="pt-[64px]"
      />

      {/* CTA Section */}
      <Reveal as="section" className="services-cta section-shell pt-[110px] pb-[40px] text-center max-sm:pt-[72px]">
        <div className="max-w-[720px] mx-auto p-[56px_36px] border border-[var(--border)] rounded-[var(--radius-lg)] bg-[var(--paper)] max-sm:p-[36px_22px]">
          <h2 className="m-0 text-[clamp(28px,3.2vw,42px)] font-semibold tracking-[-0.025em] text-[#0b0c0c] leading-[1.15]">
            {ctaTitle}
          </h2>
          <p className="max-w-[480px] mx-auto mt-[16px] mb-[32px] text-[var(--text)] text-[15px] leading-[1.55]">
            {ctaText}
          </p>
          <Button variant="filled" href="/contact" className="min-h-[52px] px-[32px] rounded-none">
            Book Free Consultation
          </Button>
        </div>
      </Reveal>
    </main>
  );
}
