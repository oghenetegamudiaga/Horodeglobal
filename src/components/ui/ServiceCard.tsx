import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

interface ServiceCardProps {
  title: string;
  description: string;
  href?: string;
  icon?: string | null;
  iconType?: "lucide" | "custom" | string | null;
  className?: string;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({
  title,
  description,
  href = "#contact",
  className = "",
}) => {
  return (
    <article
      className={`min-h-[240px] p-[40px_28px_32px] border border-[var(--border)] rounded-[var(--radius-md)] bg-[var(--card-bg)] max-sm:min-h-[190px] max-sm:p-[28px_22px_24px] transition-all duration-200 ease-out hover:-translate-y-1 hover:border-[#0b0c0c]/30 hover:shadow-[0_12px_32px_rgba(0,0,0,0.06)] flex flex-col justify-between ${className}`}
    >
      <div>
        <h3 className="m-0 mb-[14px] text-[#0b0c0c] text-[22px] font-semibold leading-[1.2] tracking-[-0.015em]">
          {title}
        </h3>
        <p className="max-w-[330px] m-0 mb-[28px] text-[var(--text)] text-[14px] leading-[1.6]">
          {description}
        </p>
      </div>

      <Link
        href={href}
        className="text-[#0b0c0c] text-[13px] font-semibold inline-flex items-center gap-1 hover:underline"
      >
        Learn more <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
      </Link>
    </article>
  );
};
