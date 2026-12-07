"use client";

import Link from "next/link";
import { GitBranch, Mail, X, ExternalLink } from "lucide-react";
import { useEffect, useState } from "react";
import { getProfile, getSocialLinks } from "@/lib/supabase/queries";
import { placeholderProfile, placeholderSocialLinks } from "@/lib/placeholder";

type Profile = typeof placeholderProfile;
type SocialLink = typeof placeholderSocialLinks[number];

const ICONS: Record<string, React.ReactNode> = {
  GitHub: <GitBranch className="h-5 w-5" />,
  LinkedIn: <ExternalLink className="h-5 w-5" />,
  X: <X className="h-5 w-5" />,
  Email: <Mail className="h-5 w-5" />,
};

const NAV = ["Home", "About", "Skills", "Projects", "Experience", "Education", "Certifications", "Contact"] as const;

export default function Footer() {
  const [profile, setProfile] = useState<Profile>(placeholderProfile);
  const [socials, setSocials] = useState<SocialLink[]>(placeholderSocialLinks);
  const [year, setYear] = useState<number>(0);

  useEffect(() => {
    getProfile().then((p) => {
      if (p) setProfile(p as Profile);
    });
    getSocialLinks().then((s) => {
      if (s.length > 0) setSocials(s as SocialLink[]);
    });
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setYear(new Date().getFullYear());
  }, []);

  const p = profile;

  return (
    <footer className="border-t border-border bg-background/50 backdrop-blur">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2">
              <span className="text-xl font-bold tracking-tight text-foreground">
                {p.full_name}
              </span>
            </div>
            <p className="text-sm text-primary font-medium">{p.title}</p>
            <p className="text-sm text-muted-foreground">
              {p.location ? <span>{p.location} &bull; </span> : null}
              <a href={`mailto:${p.email}`} className="hover:underline">
                {p.email}
              </a>
            </p>
            <div className="flex gap-4">
              {socials.map((s) => {
                const Icon = ICONS[s.platform];
                if (!Icon) return null;
                return (
                  <a
                    key={s.platform}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-lg border border-border bg-card p-2 text-muted-foreground hover:text-primary hover:border-primary/50 transition-colors"
                    aria-label={s.platform}
                  >
                    <span className="sr-only">{s.platform}</span>
                    {Icon}
                  </a>
                );
              })}
            </div>
          </div>

          <div className="md:col-span-3 border-l border-border md:border-l-0 md:pl-8 space-y-6">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground">
              Quick links
            </h3>
            <ul className="space-y-3">
              {NAV.map((name) => (
                <li key={name}>
                  <Link
                    href={`#${name.toLowerCase()}`}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                    onClick={(e) => {
                      e.preventDefault();
                      document
                        .getElementById(name.toLowerCase())
                        ?.scrollIntoView({ behavior: "smooth" });
                    }}
                  >
                    {name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 border-l border-border md:border-l-0 md:pl-8 space-y-6">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground">
              Contact
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Mail className="h-4 w-4 shrink-0 text-primary mt-0.5" />
                <div>
                  <p className="text-sm text-muted-foreground">Email</p>
                  <a
                    href={`mailto:${p.email}`}
                    className="text-sm font-medium text-foreground hover:underline"
                  >
                    {p.email}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="h-4 w-4 shrink-0 text-muted-foreground mt-0.5">
                  📍
                </span>
                <p className="text-sm text-muted-foreground">{p.location}</p>
              </li>
            </ul>
          </div>
        </div>

        <hr className="h-px bg-border my-8" />
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            {year} {p.full_name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
