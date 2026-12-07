"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { ThemeToggle } from "@/components/layout/ThemeToggle";import {
  GitBranch,
  Mail,
  Menu,
  X,
  ExternalLink,
  ChevronRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const NAV_LINKS = [
  { name: "Home", href: "#hero" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Education", href: "#education" },
  { name: "Certifications", href: "#certifications" },
  { name: "Contact", href: "#contact" },
];

const SOCIAL_LINKS = [
  { name: "GitHub", href: "https://github.com/", icon: <GitBranch className="h-5 w-5" /> },
  { name: "LinkedIn", href: "https://linkedin.com/", icon: <ExternalLink className="h-5 w-5" /> },
  { name: "X", href: "https://x.com/", icon: <X className="h-5 w-5" /> },
  { name: "Email", href: "mailto:", icon: <Mail className="h-5 w-5" /> },
];

export function Navbar() {
  const [activeSection, setActiveSection] = useState<string>("#hero");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const handleScroll = useCallback(() => {
    const y = window.scrollY;
    setScrolled(y > 20);
    for (const link of NAV_LINKS) {
      const el = document.getElementById(link.href.slice(1));
      if (!el) continue;
      const rect = el.getBoundingClientRect();
      if (rect.top <= 120 && rect.bottom >= 120) {
        setActiveSection(link.href);
      }
    }
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  const scrollTo = (href: string) => {
    const el = document.getElementById(href.slice(1));
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
    setMobileOpen(false);
  };

  return (
    <nav
      className={[
        "fixed top-0 left-0 right-0 z-40",
        scrolled
          ? "bg-background/80 backdrop-blur-md border-b border-border"
          : "",
      ].join(" ")}
      aria-label="Main navigation"
    >
      <div className="flex items-center justify-between px-6 py-4">
        <Link
          href="#hero"
          className="flex items-center gap-2"
          onClick={(e) => {
            e.preventDefault();
            scrollTo("#hero");
          }}
        >
          <span className="text-xl font-bold tracking-tight">PORTFOLIO</span>
        </Link>

        <div className="hidden md:flex items-center gap-8 text-sm">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={[
                "transition-colors",
                activeSection === link.href
                  ? "text-primary"
                  : "text-foreground hover:text-primary",
              ].join(" ")}
              onClick={(e) => {
                e.preventDefault();
                scrollTo(link.href);
              }}
            >
              {link.name}
            </Link>
          ))}
          <a
            href="https://github.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-foreground hover:text-primary transition-colors"
            aria-label="GitHub"
          >
            <GitBranch className="h-5 w-5" />
          </a>
          <ThemeToggle />
        </div>

        <div className="flex items-center gap-3 md:hidden">
          <ThemeToggle />
          <Button
            variant="outline"
            size="sm"
            onClick={() => setMobileOpen((p) => !p)}
            aria-label="Toggle mobile menu"
            className="h-9 w-9 p-0"
          >
            <span className="sr-only">Open menu</span>
            {mobileOpen ? (
              <ChevronRight className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </Button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-card border-b border-border p-6">
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <Button
                key={link.name}
                variant="ghost"
                className="w-full text-left justify-start px-0 py-2 text-sm"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo(link.href);
                }}
              >
                {link.name}
              </Button>
            ))}
            <Separator />
            <div className="flex flex-col gap-2 text-sm">
              {SOCIAL_LINKS.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-foreground hover:text-primary transition-colors"
                >
                  {s.icon}
                  <span>{s.name}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}

function Separator() {
  return <div className="h-px bg-border my-4" />;
}
