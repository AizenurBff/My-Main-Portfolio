"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { GitBranch, ExternalLink, Mail, X, Download, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const PLACEHOLDER_AVATAR =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='600' height='600' viewBox='0 0 600 600'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0%25' y1='0%25' x2='100%25' y2='100%25'%3E%3Cstop offset='0%25' stop-color='%230f172a'/%3E%3Cstop offset='100%25' stop-color='%23334155'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='600' height='600' fill='url(%23g)' rx='8%'/%3E%3Ccircle cx='300' cy='260' r='130' fill='%23475569'/%3E%3Cpath d='M190 420 Q300 340 410 420' stroke='%23475569' stroke-width='22' fill='none' stroke-linecap='round'/%3E%3Ccircle cx='300' cy='520' r='28' fill='%2394a3b8'/%3E%3C/svg%3E";

const SOCIALS = [
  { name: "GitHub", href: "https://github.com/", icon: <GitBranch className="h-5 w-5" /> },
  { name: "LinkedIn", href: "https://linkedin.com/", icon: <ExternalLink className="h-5 w-5" /> },
  { name: "X", href: "https://x.com/", icon: <X className="h-5 w-5" /> },
  { name: "Email", href: "mailto:", icon: <Mail className="h-5 w-5" /> },
];

export function Hero() {
  return (
    <section id="hero" className="relative min-h-[70vh] sm:min-h-[90vh] flex flex-col items-center justify-center px-6 pt-20 pb-12 overflow-hidden">
      <motion.div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-primary/10 rounded-full blur-[120px] -z-10"
        animate={{ opacity: [0, 0.4, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="relative z-10 flex flex-col items-center justify-center text-center space-y-6 max-w-2xl">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-sm font-medium tracking-widest text-primary uppercase">
            Full-Stack Developer
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl md:text-6xl font-bold tracking-tight leading-tight text-foreground"
        >
          <span className="block">Hi, I&apos;m</span>
          <span className="block text-primary">JohnCarl</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg md:text-xl text-muted-foreground max-w-md leading-relaxed"
        >
          I build accessible, performant web applications with a focus on clean
          code and deliberate design.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="relative inline-block"
        >
          <span className="absolute -inset-1 rounded-2xl bg-gradient-to-br from-primary/40 to-cyan-500/30 blur opacity-50 animate-pulse"></span>
          <Image
            src={process.env.NEXT_PUBLIC_AVATAR_URL || PLACEHOLDER_AVATAR}
            alt="Profile photo of JohnCarl"
            width={320}
            height={320}
            className="relative z-10 rounded-2xl border border-border bg-card shadow-lg"
            style={{ objectFit: "cover" }}
            priority
          />
          <p className="mt-4 text-xs text-muted-foreground">
            Replace with your own photo via NEXT_PUBLIC_AVATAR_URL
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-wrap justify-center gap-4"
        >
          {SOCIALS.map((s) => (
            <a
              key={s.name}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-xl border border-border bg-card flex items-center justify-center text-foreground hover:text-primary hover:border-primary/50 transition-colors"
              aria-label={s.name}
            >
              <span className="sr-only">{s.name}</span>
              {s.icon}
            </a>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex flex-wrap justify-center gap-3"
        >
          <Button asChild variant="default" size="lg" className="px-8">
            <Link href="/resume.pdf">
              <Download className="h-4 w-4 mr-2" /> Download Resume
            </Link>
          </Button>
          <Button asChild size="lg" className="px-8">
            <Link href="#projects">
              View Projects <ArrowRight className="h-4 w-4 ml-2" />
            </Link>
          </Button>
          <Button variant="outline" size="lg" asChild className="px-8">
            <Link href="#contact">Contact Me</Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
