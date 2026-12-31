import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { EyebrowLabel } from "@/components/ui/EyebrowLabel";
import { Button } from "@/components/ui/Button";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { EditorialServicesSection } from "@/components/home/EditorialServicesSection";
import { ScrollFillStatement } from "@/components/home/ScrollFillStatement";
import { InlineContactForm } from "@/components/home/InlineContactForm";
import { Reveal } from "@/components/ui/Reveal";
import {
  supabase,
  Service,
  Project,
  getSiteContentMap,
  getSiteSettings,
  DEFAULT_SITE_CONTENT,
  DEFAULT_SITE_SETTINGS,
} from "@/lib/supabase";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  return {
    title: `${settings.site_title || "Horode Design Studio"} | Brand, Design & Software`,
    description: settings.meta_description,
  };
}

const defaultServices: Service[] = [
  {
    id: "1",
    slug: "branding-strategy",
    name: "Branding & Strategy",
    one_liner:
      "Positioning, visual identity, messaging, and brand guidelines engineered to make your business clear, premium, and impossible to ignore.",
    icon: null,
    image_url: null,
    sort_order: 1,
  },
  {
    id: "2",
    slug: "ui-ux-design",
    name: "UI/UX Design",
    one_liner:
      "User research, wireframes, design systems, and interactive prototypes — built with obsessive attention to clarity, hierarchy, and flow.",
    icon: null,
    image_url: null,
    sort_order: 2,
  },
  {
    id: "3",
    slug: "software-app-dev",
    name: "Software & App Dev",
    one_liner:
      "Custom websites, web applications, and mobile products architected for speed, reliability, and long-term business growth.",
    icon: null,
    image_url: null,
    sort_order: 3,
  },
];

const defaultProjects: Project[] = [
  {
    id: "1",
    slug: "zalyx-ledger",
    name: "Zalyx Ledger",
    one_liner:
      "Zalyx Ledger helps African business owners manage and track their business records seamlessly.",
    service_tags: ["Branding Services", "Product Design", "Social Media Design"],
    thumbnail_url: "/assets/zalyx-ledger.png",
    featured: true,
    sort_order: 1,
  },
  {
    id: "2",
    slug: "ravex",
    name: "Ravex",
    one_liner: "A fintech product that helps users easily pay utility bills.",
    service_tags: ["Branding Services", "Social Media Design"],
    thumbnail_url: "/assets/ravex.png",
    featured: true,
    sort_order: 2,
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

async function getProjects(): Promise<Project[]> {
  try {
    if (
      !process.env.NEXT_PUBLIC_SUPABASE_URL ||
      process.env.NEXT_PUBLIC_SUPABASE_URL.includes("placeholder")
    ) {
      return defaultProjects;
    }
    const { data, error } = await supabase
      .from("projects")
      .select("*")
      .eq("featured", true)
      .order("sort_order", { ascending: true });

    if (error || !data || data.length === 0) {
      return defaultProjects;
    }
    return data;
  } catch {
    return defaultProjects;
  }
}

export default async function Home() {
  const [services, projects, content, settings] = await Promise.all([
    getServices(),
    getProjects(),
    getSiteContentMap(),
    getSiteSettings(),
  ]);

  const heroHeadline = content.hero_headline || DEFAULT_SITE_CONTENT.hero_headline;
  const heroSubhead = content.hero_subhead || DEFAULT_SITE_CONTENT.hero_subhead;
  const heroCtaText = content.hero_cta_text || DEFAULT_SITE_CONTENT.hero_cta_text;
  const whoWeAreText =
    content.who_we_are_text ||
    "We build digital foundations that help businesses grow with intention. From brand strategy and identity design to custom software engineering, every system we craft makes your company visible, trusted, and infinitely scalable.";
  const contactEmail = settings.email || DEFAULT_SITE_SETTINGS.email;

  return (
    <main className="w-full overflow-x-clip">
      {/* ========== HERO (Light Editorial Grid) ========== */}
      <Reveal
        as="section"
        className="relative w-full overflow-hidden flex flex-col items-center justify-center text-center pt-[212px] pb-[224px] max-lg:pt-[152px] max-lg:pb-[160px] max-sm:pt-[112px] max-sm:pb-[120px]"
      >
        {/* Hairline Editorial Grid Backdrop */}
        <div
          className="hero-grid-bg absolute inset-0 z-0 pointer-events-none select-none"
          aria-hidden="true"
        />

        <div className="section-shell relative z-10 flex flex-col items-center text-center">
          <h1
            id="hero-title"
            className="max-w-[780px] mx-auto m-0 mb-[22px] text-[#0b0c0c] text-[clamp(38px,5.2vw,68px)] max-sm:text-[36px] max-[400px]:text-[31px] font-bold leading-[1.06] tracking-[-0.03em]"
          >
            {heroHeadline}
          </h1>

          <p className="max-w-[540px] mx-auto m-0 mb-[108px] max-sm:mb-[72px] text-[var(--text)] text-[clamp(16px,1.4vw,19px)] leading-[1.5]">
            {heroSubhead}
          </p>

          <Button
            variant="hero"
            href="/contact"
            className="py-[32px] px-[68px] text-[clamp(20px,2vw,28px)] font-medium tracking-[-0.015em] max-md:py-[24px] max-md:px-[50px] max-md:text-[20px] max-sm:py-[20px] max-sm:px-[36px] max-sm:text-[17px]"
          >
            {heroCtaText}
          </Button>
        </div>
      </Reveal>

      {/* ========== SELECTED PROJECTS ========== */}
      <Reveal
        as="section"
        id="works"
        className="section-shell pt-[56px] pb-[64px] max-sm:pt-[32px] max-sm:pb-[40px]"
      >
        <div className="flex items-end justify-between gap-[20px] mb-[36px] max-sm:flex-col max-sm:items-start max-sm:gap-[10px]">
          <div>
            <EyebrowLabel className="mb-[10px]">Our Works</EyebrowLabel>
            <h2
              id="works-title"
              className="m-0 text-[clamp(32px,3.6vw,48px)] font-medium leading-[1.1] tracking-[-0.025em] text-[#0b0c0c]"
            >
              Selected Projects
            </h2>
          </div>
          <Link
            href="/work"
            className="editorial-link text-[14px] font-medium text-[#0b0c0c]"
          >
            View all work →
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-x-[28px] gap-y-[48px] max-md:grid-cols-1 max-md:gap-y-[40px]">
          {projects.map((project, index) => (
            <Reveal key={project.id || project.slug} delay={index * 0.08}>
              <ProjectCard
                title={project.name}
                description={project.one_liner || ""}
                imageSrc={project.thumbnail_url || "/assets/zalyx-ledger.png"}
                imageAlt={project.name}
                tags={project.service_tags || []}
                href={`/work/${project.slug}`}
              />
            </Reveal>
          ))}
        </div>
      </Reveal>

      {/* ========== SERVICES (Surce-style Numbered Rows — Option A) ========== */}
      <EditorialServicesSection services={services} />

      {/* ========== ABOUT (LankyJo Scroll-Fill Statement) ========== */}
      <section
        id="about"
        className="w-full border-t border-[var(--border-strong)] py-[112px] max-lg:py-[84px] max-sm:py-[64px]"
      >
        <div className="section-shell grid grid-cols-[minmax(200px,360px)_minmax(0,1fr)] gap-[48px] items-start max-lg:grid-cols-1 max-lg:gap-[28px]">
          <div>
            <h2
              id="about-title"
              className="m-0 text-[clamp(44px,4.5vw,60px)] font-semibold leading-[1.02] tracking-[-0.03em] text-[#0b0c0c]"
            >
              About
            </h2>
            <p className="m-0 mt-[14px] text-[14px] leading-[1.45] text-[var(--text)]">
              We create solutions.
              <br />
              We build systems.
            </p>
          </div>

          <div className="flex flex-col gap-[32px]">
            <ScrollFillStatement text={whoWeAreText} />
            <div>
              <Link
                href="/about"
                className="editorial-link text-[15px] font-medium text-[#0b0c0c]"
              >
                Learn more about Horode →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ========== CONTACT (LankyJo Conversational Inline Form) ========== */}
      <section
        id="contact"
        className="w-full border-t border-[var(--border-strong)] bg-white py-[128px] max-lg:py-[92px] max-sm:py-[72px]"
      >
        <div className="section-shell grid grid-cols-[minmax(200px,360px)_minmax(0,1fr)] gap-[48px] items-start max-lg:grid-cols-1 max-lg:gap-[36px]">
          <div>
            <h2
              id="contact-title"
              className="m-0 text-[clamp(44px,4.5vw,60px)] font-semibold leading-[1.02] tracking-[-0.03em] text-[#0b0c0c]"
            >
              Contact
            </h2>
            <p className="m-0 mt-[12px] text-[14px] leading-[1.45] text-[var(--text)]">
              We create solutions,
              <br />
              we build systems.
            </p>
          </div>

          <InlineContactForm email={contactEmail} />
        </div>
      </section>
    </main>
  );
}
