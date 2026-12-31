import React from "react";
import type { Metadata } from "next";
import { EyebrowLabel } from "@/components/ui/EyebrowLabel";
import { InlineContactForm } from "@/components/home/InlineContactForm";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal } from "@/components/ui/Reveal";
import {
  getSiteSettings,
  getSiteContentMap,
  DEFAULT_SITE_CONTENT,
  DEFAULT_SITE_SETTINGS,
} from "@/lib/supabase";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  return {
    title: `Contact Us | ${settings.site_title || "Horode Design Studio"}`,
    description:
      "Get in touch with Horode Design Studio. Let's discuss your brand strategy, UI/UX design, or software project.",
  };
}

export default async function ContactPage() {
  const [content, settings] = await Promise.all([
    getSiteContentMap(),
    getSiteSettings(),
  ]);

  const eyebrow = content.contact_eyebrow || DEFAULT_SITE_CONTENT.contact_eyebrow;
  const subheading = content.contact_subheading || DEFAULT_SITE_CONTENT.contact_subheading;
  const steps: string[] = Array.isArray(content.contact_steps)
    ? content.contact_steps
    : DEFAULT_SITE_CONTENT.contact_steps;
  const email = settings.email || DEFAULT_SITE_SETTINGS.email;

  return (
    <main className="pb-[120px] max-sm:pb-[72px]">
      {/* Conversational Inline Form Hero */}
      <Reveal as="section" className="w-full bg-white border-b border-[var(--border-strong)] py-[108px] max-md:py-[72px]">
        <div className="section-shell grid grid-cols-[minmax(200px,360px)_minmax(0,1fr)] gap-[48px] items-start max-lg:grid-cols-1 max-lg:gap-[32px]">
          <div>
            <EyebrowLabel className="mb-[14px]">{eyebrow}</EyebrowLabel>
            <h1 className="m-0 text-[clamp(44px,4.5vw,60px)] font-semibold leading-[1.02] tracking-[-0.03em] text-[#0b0c0c]">
              Contact
            </h1>
            <p className="m-0 mt-[14px] text-[14px] leading-[1.5] text-[var(--text)]">
              We create solutions,
              <br />
              we build systems.
            </p>
          </div>

          <InlineContactForm email={email} />
        </div>
      </Reveal>

      {/* Detailed Project Brief & What Happens Next */}
      <Reveal as="section" className="section-shell pt-[96px] max-sm:pt-[64px]">
        <div className="grid grid-cols-[minmax(280px,400px)_minmax(0,1fr)] gap-[72px] items-start max-lg:grid-cols-1 max-lg:gap-[40px]">
          <aside>
            <h2 className="m-0 mb-[20px] text-[24px] font-semibold tracking-[-0.015em] text-[#0b0c0c]">
              {subheading}
            </h2>
            <ol className="m-0 p-0 text-[var(--text)] text-[15px] leading-[1.7] list-decimal list-inside space-y-[12px]">
              {steps.map((stepItem: string, idx: number) => (
                <li key={idx}>{stepItem}</li>
              ))}
            </ol>
          </aside>

          <div>
            <p className="m-0 mb-[20px] text-[14px] font-medium text-[var(--muted)] uppercase tracking-[0.06em]">
              Prefer a detailed project brief?
            </p>
            <ContactForm />
          </div>
        </div>
      </Reveal>
    </main>
  );
}
