"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/form";
import { Label } from "@/components/ui/form";
import { Textarea } from "@/components/ui/form";
import { Plus, Trash2, Edit3 } from "lucide-react";

type Project = {
  id: string;
  title: string;
  description: string;
  short_description?: string | null;
  category: string;
  github_url?: string | null;
  live_url?: string | null;
  featured: boolean;
  thumbnail_url?: string | null;
};

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Project | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    loadProjects();
  }, []);

  async function loadProjects() {
    try {
      const res = await fetch("/api/admin/projects");
      if (!res.ok) throw new Error("Failed to load projects");
      const data = await res.json();
      setProjects(data.projects || []);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load projects");
    } finally {
      setLoading(false);
    }
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    setFormError(null);
    setSaving(true);
    try {
      const res = await fetch("/api/admin/projects", {
        method: editing ? "PUT" : "POST",
        body: formData,
      });
      if (!res.ok) {
        const err = await res.json();
        setFormError(err.error?._form?.[0] || "Failed to save project");
        return;
      }
      setOpen(false);
      setEditing(null);
      await loadProjects();
    } catch (e) {
      setFormError(e instanceof Error ? e.message : "Failed to save project");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this project?")) return;
    try {
      const res = await fetch(`/api/admin/projects?id=${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed to delete");
      await loadProjects();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to delete project");
    }
  }

  if (loading) return <div className="p-6">Loading…</div>;

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-foreground">Projects</h2>
          <p className="text-muted-foreground">Manage your portfolio projects.</p>
        </div>
        <Button onClick={() => { setEditing(null); setOpen(true); }}>
          <Plus className="h-4 w-4 mr-2" /> Add Project
        </Button>
      </div>

      {error && (
        <div className="rounded-md bg-destructive/10 border border-destructive/20 p-4 text-xs text-destructive">
          {error}
        </div>
      )}

      <div className="rounded-xl border border-border bg-card shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-muted/50 border-b border-border">
            <tr>
              <th className="px-6 py-3 text-sm font-medium text-muted-foreground">Title</th>
              <th className="px-6 py-3 text-sm font-medium text-muted-foreground">Category</th>
              <th className="px-6 py-3 text-sm font-medium text-muted-foreground">Featured</th>
              <th className="px-6 py-3 text-sm font-medium text-muted-foreground text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {projects.map((p) => (
              <tr key={p.id} className="hover:bg-accent/50 transition-colors">
                <td className="px-6 py-4">
                  <div className="font-medium text-foreground">{p.title}</div>
                  <div className="text-xs text-muted-foreground">{p.description?.slice(0, 80)}</div>
                </td>
                <td className="px-6 py-4">
                  <span className="text-xs px-2 py-1 rounded border border-input bg-background text-muted-foreground">
                    {p.category}
                  </span>
                </td>
                <td className="px-6 py-4">
                  {p.featured ? (
                    <span className="text-xs px-2 py-1 rounded border border-primary/50 bg-primary/10 text-primary">
                      Featured
                    </span>
                  ) : (
                    <span className="text-xs text-muted-foreground">—</span>
                  )}
                </td>
                <td className="px-6 py-4 text-right">
                  <Button variant="ghost" size="sm" onClick={() => { setEditing(p); setOpen(true); }}>
                    <Edit3 className="h-3 w-3 mr-1" /> Edit
                  </Button>
                  <Button variant="destructive" size="sm" onClick={() => handleDelete(p.id)} className="ml-2">
                    <Trash2 className="h-3 w-3" />
                  </Button>
                </td>
              </tr>
            ))}
            {projects.length === 0 && (
              <tr>
                <td colSpan={4} className="px-6 py-12 text-center text-muted-foreground">
                  No projects yet. Add your first project.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-card rounded-xl border border-border max-w-lg w-full p-6 shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-foreground">
                {editing ? "Edit Project" : "Add Project"}
              </h3>
              <Button variant="ghost" size="sm" onClick={() => setOpen(false)}>
                <span className="sr-only">Close</span>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="h-4 w-4"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
              </Button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input type="hidden" name="id" defaultValue={editing?.id || ""} />
              <div className="space-y-2">
                <Label htmlFor="title">Title</Label>
                <Input id="title" required defaultValue={editing?.title || ""} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea id="description" rows={3} required defaultValue={editing?.description || ""} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="short_description">Short description</Label>
                <Input id="short_description" defaultValue={editing?.short_description || ""} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="category">Category</Label>
                <Input id="category" defaultValue={editing?.category || "web"} />
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="github_url">GitHub URL</Label>
                  <Input id="github_url" type="url" defaultValue={editing?.github_url || ""} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="live_url">Live Demo URL</Label>
                  <Input id="live_url" type="url" defaultValue={editing?.live_url || ""} />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="thumbnail_url">Thumbnail URL</Label>
                <Input id="thumbnail_url" type="url" defaultValue={editing?.thumbnail_url || ""} />
              </div>
              <div className="flex items-center gap-2">
                <input id="featured" type="checkbox" defaultChecked={editing?.featured || false} />
                <Label htmlFor="featured" className="text-sm text-muted-foreground">Featured project</Label>
              </div>
              {formError && (
                <div className="rounded-md bg-destructive/10 border border-destructive/20 p-3 text-xs text-destructive">
                  {formError}
                </div>
              )}
              <div className="flex justify-end gap-3 pt-4">
                <Button type="button" variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
                <Button type="submit" disabled={saving}>
                  {saving ? "Saving…" : editing ? "Update" : "Create"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
