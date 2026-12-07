"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/form";
import { Label } from "@/components/ui/form";
import { Plus, Trash2 } from "lucide-react";

type Education = {
  id: string;
  institution: string;
  degree: string;
  start_date: string;
  end_date?: string | null;
  current: boolean;
};

export default function EducationPage() {
  const [education, setEducation] = useState<Education[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    loadEducation();
  }, []);

  async function loadEducation() {
    try {
      const res = await fetch("/api/admin/education");
      if (!res.ok) throw new Error("Failed to load education");
      const data = await res.json();
      setEducation(data.education || []);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load education");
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
      const res = await fetch("/api/admin/education", { method: "POST", body: formData });
      if (!res.ok) {
        const err = await res.json();
        setFormError(err.error?._form?.[0] || "Failed to save education");
        return;
      }
      setOpen(false);
      await loadEducation();
    } catch (e) {
      setFormError(e instanceof Error ? e.message : "Failed to save education");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this education entry?")) return;
    try {
      const res = await fetch(`/api/admin/education?id=${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed to delete");
      await loadEducation();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to delete education");
    }
  }

  if (loading) return <div className="p-6">Loading…</div>;

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-foreground">Education</h2>
          <p className="text-muted-foreground">Manage your education history.</p>
        </div>
        <Button onClick={() => setOpen(true)}>
          <Plus className="h-4 w-4 mr-2" /> Add Education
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
              <th className="px-6 py-3 text-sm font-medium text-muted-foreground">Degree</th>
              <th className="px-6 py-3 text-sm font-medium text-muted-foreground">Institution</th>
              <th className="px-6 py-3 text-sm font-medium text-muted-foreground text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {education.map((e) => (
              <tr key={e.id} className="hover:bg-accent/50 transition-colors">
                <td className="px-6 py-4 font-medium text-foreground">{e.degree}</td>
                <td className="px-6 py-4">{e.institution}</td>
                <td className="px-6 py-4 text-right">
                  <Button variant="destructive" size="sm" onClick={() => handleDelete(e.id)}>
                    <Trash2 className="h-3 w-3" />
                  </Button>
                </td>
              </tr>
            ))}
            {education.length === 0 && (
              <tr>
                <td colSpan={3} className="px-6 py-12 text-center text-muted-foreground">
                  No education entries yet. Add your first entry.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-card rounded-xl border border-border max-w-lg w-full p-6 shadow-xl">
            <h3 className="text-lg font-semibold text-foreground mb-4">Add Education</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="institution">Institution</Label>
                <Input id="institution" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="degree">Degree</Label>
                <Input id="degree" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="field_of_study">Field of Study</Label>
                <Input id="field_of_study" />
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
                <Label htmlFor="current" className="text-sm text-muted-foreground">Currently studying</Label>
              </div>
              <div className="space-y-2">
                <Label htmlFor="gpa">GPA</Label>
                <Input id="gpa" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="honors">Honors</Label>
                <Input id="honors" />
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
