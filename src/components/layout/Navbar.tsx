"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/Button";

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    document.body.classList.remove("menu-open");
  }, [pathname]);

  if (pathname?.startsWith("/admin")) {
    return null;
  }

  const toggleMenu = () => {
    const nextState = !isOpen;
    setIsOpen(nextState);
    if (nextState) {
      document.body.classList.add("menu-open");
    } else {
      document.body.classList.remove("menu-open");
    }
  };

  const closeMenu = () => {
    setIsOpen(false);
    document.body.classList.remove("menu-open");
  };

  const links = [
    { href: "/", label: "Home" },
    { href: "/services", label: "Services" },
    { href: "/about", label: "About Us" },
    { href: "/work", label: "Works" },
    { href: "/blog", label: "Blog" },
  ];

  return (
    <header className={`site-header ${isScrolled ? "scrolled" : ""}`} id="top">
      <div className="site-header-inner">
        <Link href="/" className="brand shrink-0" aria-label="Horode home" onClick={closeMenu}>
          <img src="/assets/horode-logo-black.png" alt="Horode" />
        </Link>

        <button
          className={`menu-toggle ${isOpen ? "open" : ""}`}
          type="button"
          onClick={toggleMenu}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
        >
          <span></span>
          <span></span>
        </button>

        <nav
          className={`site-nav ${isOpen ? "open" : ""}`}
          aria-label="Primary navigation"
        >
          {links.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname?.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className={isActive ? "active" : ""}
              >
                {link.label}
              </Link>
            );
          })}
          <Button
            variant="outline"
            href="/contact"
            className="nav-button"
            onClick={closeMenu}
          >
            Contact us
          </Button>
        </nav>
      </div>
    </header>
  );
};
