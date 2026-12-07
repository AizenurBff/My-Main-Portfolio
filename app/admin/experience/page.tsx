"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/form";
import { Label } from "@/components/ui/form";
import { Textarea } from "@/components/ui/form";
import { Plus, Trash2 } from "lucide-react";

type Experience = {
  id: string;
  position: string;
  company: string;
  employment_type: string;
  start_date: string;
  end_date?: string | null;
  current: boolean;
};

export default function ExperiencePage() {
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    loadExperiences();
  }, []);

  async function loadExperiences() {
    try {
      const res = await fetch("/api/admin/experiences");
      if (!res.ok) throw new Error("Failed to load experiences");
      const data = await res.json();
      setExperiences(data.experiences || []);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load experiences");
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
      const res = await fetch("/api/admin/experiences", { method: "POST", body: formData });
      if (!res.ok) {
        const err = await res.json();
        setFormError(err.error?._form?.[0] || "Failed to save experience");
        return;
      }
      setOpen(false);
      await loadExperiences();
    } catch (e) {
      setFormError(e instanceof Error ? e.message : "Failed to save experience");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this experience?")) return;
    try {
      const res = await fetch(`/api/admin/experiences?id=${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed to delete");
      await loadExperiences();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to delete experience");
    }
  }

  if (loading) return <div className="p-6">Loading…</div>;

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-foreground">Experience</h2>
          <p className="text-muted-foreground">Manage your work experience.</p>
        </div>
        <Button onClick={() => setOpen(true)}>
          <Plus className="h-4 w-4 mr-2" /> Add Experience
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
              <th className="px-6 py-3 text-sm font-medium text-muted-foreground">Position</th>
              <th className="px-6 py-3 text-sm font-medium text-muted-foreground">Company</th>
              <th className="px-6 py-3 text-sm font-medium text-muted-foreground text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {experiences.map((e) => (
              <tr key={e.id} className="hover:bg-accent/50 transition-colors">
                <td className="px-6 py-4 font-medium text-foreground">{e.position}</td>
                <td className="px-6 py-4">{e.company}</td>
                <td className="px-6 py-4 text-right">
                  <Button variant="destructive" size="sm" onClick={() => handleDelete(e.id)}>
                    <Trash2 className="h-3 w-3" />
                  </Button>
                </td>
              </tr>
            ))}
            {experiences.length === 0 && (
              <tr>
                <td colSpan={3} className="px-6 py-12 text-center text-muted-foreground">
                  No experience yet. Add your first entry.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-card rounded-xl border border-border max-w-lg w-full p-6 shadow-xl">
            <h3 className="text-lg font-semibold text-foreground mb-4">Add Experience</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="position">Position</Label>
                <Input id="position" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="company">Company</Label>
                <Input id="company" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="employment_type">Employment Type</Label>
                <Input id="employment_type" required defaultValue="full-time" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="start_date">Start Date</Label>
                <Input id="start_date" type="date" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="end_date">End Date</Label>
                <Input id="end_date" type="date" />
              </div>
              <div className="flex items-center gap-2">
                <input id="current" type="checkbox" />
                <Label htmlFor="current" className="text-sm text-muted-foreground">Current position</Label>
              </div>
              <div className="space-y-2">
                <Label htmlFor="summary">Summary</Label>
                <Textarea id="summary" rows={3} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="responsibilities">Responsibilities (one per line)</Label>
                <Textarea id="responsibilities" rows={3} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="achievements">Achievements (one per line)</Label>
                <Textarea id="achievements" rows={3} />
              </div>
              {formError && (
                <div className="rounded-md bg-destructive/10 border border-destructive/20 p-3 text-xs text-destructive">
                  {formError}
                </div>
              )}
              <div className="flex justify-end gap-3 pt-4">
                <Button type="button" variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
                <Button type="submit" disabled={saving}>
                  {saving ? "Saving…" : "Create"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
