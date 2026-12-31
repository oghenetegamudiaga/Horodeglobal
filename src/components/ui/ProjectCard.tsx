import React from "react";
import Link from "next/link";

interface ProjectCardProps {
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  tags: string[];
  href?: string;
  className?: string;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  title,
  description,
  imageSrc,
  imageAlt,
  tags,
  href,
  className = "",
}) => {
  const imageAndTitle = (
    <>
      <div className="overflow-hidden rounded-[20px] border border-[var(--border)] bg-[var(--paper)]">
        <img
          src={imageSrc}
          alt={imageAlt}
          className="block w-full aspect-[1.52/1] object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
        />
      </div>
      <h3 className="m-[18px_0_6px] text-[#0b0c0c] text-[22px] max-sm:text-[20px] font-semibold tracking-[-0.015em] group-hover:opacity-75 transition-opacity">
        {title}
      </h3>
    </>
  );

  return (
    <article className={`project-card group ${className}`}>
      {href ? (
        <Link href={href} className="block">
          {imageAndTitle}
        </Link>
      ) : (
        imageAndTitle
      )}
      {description && (
        <p className="max-w-[560px] m-0 mb-[14px] text-[var(--text)] text-[14px] leading-[1.55]">
          {description}
        </p>
      )}
      <div className="flex flex-wrap gap-[8px]" aria-label="Project services">
        {tags.map((tag, index) => (
          <span
            key={index}
            className="inline-flex items-center min-h-[24px] px-[10px] border border-[var(--border-strong)] rounded-full text-[var(--muted)] text-[11px] font-medium bg-white"
          >
            {tag}
          </span>
        ))}
      </div>
    </article>
  );
};
