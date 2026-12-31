"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface FooterClientProps {
  phone: string;
  email: string;
  address: string;
  socialX: string;
  socialLinkedIn: string;
  socialInstagram: string;
  socialTikTok: string;
  copyrightText: string;
  telLink: string;
}

export function FooterClient({
  phone,
  email,
  address,
  socialX,
  socialLinkedIn,
  socialInstagram,
  socialTikTok,
  copyrightText,
  telLink,
}: FooterClientProps) {
  const pathname = usePathname();

  if (pathname?.startsWith("/admin")) {
    return null;
  }

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="site-footer bg-[#0b0c0c] text-white w-full">
      <div className="footer-inner pt-[72px] pb-[44px] max-md:pt-[56px] max-md:pb-[36px]">
        {/* Top Talk With Us Strip */}
        <div className="flex items-center justify-between gap-[24px] pb-[40px] border-b border-white/15 max-md:flex-col max-md:items-start max-md:gap-[12px] max-md:pb-[32px]">
          <span className="text-[clamp(28px,2.8vw,40px)] font-medium tracking-[-0.025em] text-white">
            Talk with us
          </span>
          <a
            href={`mailto:${email}`}
            className="text-[clamp(22px,2.6vw,38px)] font-medium tracking-[-0.02em] text-white underline underline-offset-8 decoration-white/60 hover:decoration-white transition-colors break-all"
          >
            {email}
          </a>
        </div>

        {/* 5-Column Editorial Link Grid */}
        <div className="grid grid-cols-5 gap-[32px] py-[52px] max-lg:grid-cols-3 max-sm:grid-cols-2 max-sm:gap-y-[32px] max-sm:py-[40px]">
          <div className="flex flex-col gap-[12px]">
            <span className="text-[13px] font-semibold text-white">Sitemap</span>
            <Link href="/" className="text-[13px] text-[#9b9b9f] hover:text-white transition-colors">
              Home
            </Link>
            <Link href="/services" className="text-[13px] text-[#9b9b9f] hover:text-white transition-colors">
              Services
            </Link>
            <Link href="/about" className="text-[13px] text-[#9b9b9f] hover:text-white transition-colors">
              About
            </Link>
            <Link href="/work" className="text-[13px] text-[#9b9b9f] hover:text-white transition-colors">
              Works
            </Link>
            <Link href="/blog" className="text-[13px] text-[#9b9b9f] hover:text-white transition-colors">
              Blog
            </Link>
            <Link href="/contact" className="text-[13px] text-[#9b9b9f] hover:text-white transition-colors">
              Contact
            </Link>
          </div>

          <div className="flex flex-col gap-[12px]">
            <span className="text-[13px] font-semibold text-white">Services</span>
            <Link href="/services/branding-strategy" className="text-[13px] text-[#9b9b9f] hover:text-white transition-colors">
              Branding &amp; Strategy
            </Link>
            <Link href="/services/ui-ux-design" className="text-[13px] text-[#9b9b9f] hover:text-white transition-colors">
              UI/UX Design
            </Link>
            <Link href="/services/software-app-dev" className="text-[13px] text-[#9b9b9f] hover:text-white transition-colors">
              Software &amp; App Dev
            </Link>
          </div>

          <div className="flex flex-col gap-[12px]">
            <span className="text-[13px] font-semibold text-white">Selected Work</span>
            <Link href="/work/zalyx-ledger" className="text-[13px] text-[#9b9b9f] hover:text-white transition-colors">
              Zalyx Ledger
            </Link>
            <Link href="/work/ravex" className="text-[13px] text-[#9b9b9f] hover:text-white transition-colors">
              Ravex
            </Link>
            <Link href="/work" className="text-[13px] text-[#9b9b9f] hover:text-white transition-colors">
              All Projects
            </Link>
          </div>

          <div className="flex flex-col gap-[12px]">
            <span className="text-[13px] font-semibold text-white">Contact</span>
            <a href={telLink} className="text-[13px] text-[#9b9b9f] hover:text-white transition-colors">
              {phone}
            </a>
            <a href={`mailto:${email}`} className="text-[13px] text-[#9b9b9f] hover:text-white transition-colors break-all">
              {email}
            </a>
            <span className="text-[13px] text-[#9b9b9f]">{address}</span>
          </div>

          <div className="flex flex-col gap-[12px]">
            <span className="text-[13px] font-semibold text-white">Socials</span>
            {socialX && (
              <a href={socialX} target="_blank" rel="noopener noreferrer" className="text-[13px] text-[#9b9b9f] hover:text-white transition-colors">
                X (Twitter)
              </a>
            )}
            {socialLinkedIn && (
              <a href={socialLinkedIn} target="_blank" rel="noopener noreferrer" className="text-[13px] text-[#9b9b9f] hover:text-white transition-colors">
                LinkedIn
              </a>
            )}
            {socialInstagram && (
              <a href={socialInstagram} target="_blank" rel="noopener noreferrer" className="text-[13px] text-[#9b9b9f] hover:text-white transition-colors">
                Instagram
              </a>
            )}
            {socialTikTok && (
              <a href={socialTikTok} target="_blank" rel="noopener noreferrer" className="text-[13px] text-[#9b9b9f] hover:text-white transition-colors">
                TikTok
              </a>
            )}
          </div>
        </div>

        {/* Bottom Wordmark + Legal */}
        <div className="flex items-end justify-between gap-[32px] pt-[36px] border-t border-white/15 max-md:flex-col max-md:items-start max-md:gap-[24px]">
          <Link href="/" aria-label="Horode home" className="inline-flex items-center">
            <img
              src="/assets/horode-logo-black.png"
              alt="Horode"
              className="block w-[clamp(220px,34vw,460px)] h-auto invert"
            />
          </Link>

          <div className="flex flex-col items-end gap-[10px] max-md:items-start">
            <button
              type="button"
              onClick={scrollToTop}
              className="text-[14px] font-medium text-white underline underline-offset-4 decoration-white/60 hover:decoration-white transition-colors cursor-pointer"
            >
              Back to top ↑
            </button>
            <div className="flex flex-wrap items-center gap-[10px] text-[12px] text-[#9b9b9f]">
              <span>{copyrightText}</span>
              <span aria-hidden="true">·</span>
              <a href="#" className="hover:text-white transition-colors">
                Terms
              </a>
              <span aria-hidden="true">·</span>
              <a href="#" className="hover:text-white transition-colors">
                Privacy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
