"use client";

import { useEffect, useMemo, useState } from "react";
import { ExternalLink, GitBranch } from "lucide-react";
import Image from "next/image";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { getProjects } from "@/lib/supabase/queries";
import { placeholderProjects } from "@/lib/placeholder";

type ProjectView = {
  id: string;
  title: string;
  description: string;
  short_description: string | null;
  category: string;
  technologies: string[];
  github_url: string | null;
  live_url: string | null;
  thumbnail_url: string | null;
  featured: boolean;
};

const PROJECT_PLACEHOLDER =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='600' height='400' viewBox='0 0 600 400'%3E%3Crect width='600' height='400' fill='%231e293b'/%3E%3Ccircle cx='300' cy='200' r='60' fill='%23334155'/%3E%3C/svg%3E";

export default function Projects() {
  const [projects, setProjects] = useState<ProjectView[]>(placeholderProjects as unknown as ProjectView[]);
  const [filter, setFilter] = useState<string>("all");
  const [openProject, setOpenProject] = useState<ProjectView | null>(null);

  useEffect(() => {
    getProjects()
      .then((rows) => {
        if (rows.length > 0) {
          const mapped: ProjectView[] = rows.map((r) => ({
            id: r.id,
            title: r.title,
            description: r.description,
            short_description: r.short_description ?? null,
            category: r.category,
            technologies: r.technologies ?? [],
            github_url: r.github_url ?? null,
            live_url: r.live_url ?? null,
            thumbnail_url: r.thumbnail_url ?? null,
            featured: r.featured,
          }));
          setProjects(mapped);
        }
      })
      .catch(() => {
        // Keep placeholders if Supabase is not configured
      });
  }, []);

  const categories = useMemo(
    () => ["all", ...new Set(projects.map((p) => p.category))],
    [projects]
  );

  const filtered = projects.filter(
    (p) => filter === "all" || p.category === filter
  );

  return (
    <section id="projects" className="py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-2">
              Projects
            </h2>
            <p className="text-muted-foreground">Selected work.</p>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <Button
                key={cat}
                variant={filter === cat ? "default" : "outline"}
                className="text-xs md:text-sm"
                onClick={() => setFilter(cat)}
              >
                {cat === "all" ? "All" : cat.charAt(0).toUpperCase() + cat.slice(1)}
              </Button>
            ))}
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => (
            <Card
              key={project.id}
              className="border-border hover:border-primary/50 transition-colors group cursor-pointer"
              onClick={() => setOpenProject(project)}
            >
              {project.thumbnail_url ? (
                <Image
                  src={project.thumbnail_url}
                  alt={project.title}
                  fill
                  className="object-cover h-48 rounded-xl"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              ) : (
                <div className="h-48 rounded-xl border border-border bg-muted flex items-center justify-center relative">
                  <Image
                    src={PROJECT_PLACEHOLDER}
                    alt={`${project.title} thumbnail`}
                    fill
                    className="object-cover opacity-60"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                </div>
              )}
              <CardContent className="p-5">
                <div className="flex justify-between items-start mb-2">
                  <span className="text-xs font-medium text-muted-foreground">
                    {project.category}
                  </span>
                  <GitBranch className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {project.technologies.map((t) => (
                    <Badge key={t} variant="secondary">{t}</Badge>
                  ))}
                </div>
                <div className="flex items-center gap-3 text-xs">
                  <a
                    href={project.github_url || "#"}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-primary hover:underline disabled:opacity-50 disabled:pointer-events-none"
                  >
                    {project.github_url ? (
                      <>
                        <GitBranch className="h-3.5 w-3.5" /> GitHub
                      </>
                    ) : (
                      "Coming soon"
                    )}
                  </a>
                  {project.live_url && (
                    <a
                      href={project.live_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 text-primary hover:underline"
                    >
                      <ExternalLink className="h-3.5 w-3.5" /> Live
                    </a>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
          {filtered.length === 0 && (
            <div className="col-span-full flex flex-col items-center justify-center py-20 text-center">
              <p className="text-muted-foreground">No projects in this category.</p>
            </div>
          )}
        </div>
      </div>

      {openProject && (
        <Dialog open onOpenChange={() => setOpenProject(null)}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{openProject.title}</DialogTitle>
              <DialogDescription>{openProject.description}</DialogDescription>
            </DialogHeader>
            <div className="py-4">
              <p className="mb-4">{openProject.short_description || openProject.description}</p>
              <div className="flex flex-wrap gap-2 mb-6">
                {openProject?.technologies.map((t: string) => (
                  <Badge key={t} variant="outline">{t}</Badge>
                ))}
              </div>
              <div className="flex gap-3">
                {openProject.github_url && (
                  <a
                    href={openProject.github_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-xl text-sm font-medium hover:bg-primary/90 transition-colors"
                  >
                    <GitBranch className="h-4 w-4" /> View on GitHub
                  </a>
                )}
                {openProject.live_url && (
                  <a
                    href={openProject.live_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 border border-input bg-background text-sm font-medium rounded-xl hover:bg-accent transition-colors"
                  >
                    <ExternalLink className="h-4 w-4" /> Live Demo
                  </a>
                )}
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </section>
  );
}
