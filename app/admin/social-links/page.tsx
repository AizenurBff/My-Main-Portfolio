"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/form";
import { Label } from "@/components/ui/form";
import { Plus, Trash2 } from "lucide-react";

type SocialLink = { id: string; platform: string; url: string; sort_order: number };

export default function SocialLinksPage() {
  const [socials, setSocials] = useState<SocialLink[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    loadSocialLinks();
  }, []);

  async function loadSocialLinks() {
    try {
      const res = await fetch("/api/admin/social-links");
      if (!res.ok) throw new Error("Failed to load social links");
      const data = await res.json();
      setSocials(data.social_links || []);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load social links");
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
      const res = await fetch("/api/admin/social-links", { method: "POST", body: formData });
      if (!res.ok) {
        const err = await res.json();
        setFormError(err.error?._form?.[0] || "Failed to save social link");
        return;
      }
      setOpen(false);
      await loadSocialLinks();
    } catch (e) {
      setFormError(e instanceof Error ? e.message : "Failed to save social link");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this social link?")) return;
    try {
      const res = await fetch(`/api/admin/social-links?id=${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed to delete");
      await loadSocialLinks();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to delete social link");
    }
  }

  if (loading) return <div className="p-6">Loading…</div>;

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-foreground">Social Links</h2>
          <p className="text-muted-foreground">Manage your social media links.</p>
        </div>
        <Button onClick={() => setOpen(true)}>
          <Plus className="h-4 w-4 mr-2" /> Add Link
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
              <th className="px-6 py-3 text-sm font-medium text-muted-foreground">Platform</th>
              <th className="px-6 py-3 text-sm font-medium text-muted-foreground">URL</th>
              <th className="px-6 py-3 text-sm font-medium text-muted-foreground text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {socials.map((s) => (
              <tr key={s.id} className="hover:bg-accent/50 transition-colors">
                <td className="px-6 py-4 font-medium text-foreground">{s.platform}</td>
                <td className="px-6 py-4 text-sm text-muted-foreground truncate max-w-xs">{s.url}</td>
                <td className="px-6 py-4 text-right">
                  <Button variant="destructive" size="sm" onClick={() => handleDelete(s.id)}>
                    <Trash2 className="h-3 w-3" />
                  </Button>
                </td>
              </tr>
            ))}
            {socials.length === 0 && (
              <tr>
                <td colSpan={3} className="px-6 py-12 text-center text-muted-foreground">
                  No social links yet. Add your first link.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-card rounded-xl border border-border max-w-md w-full p-6 shadow-xl">
            <h3 className="text-lg font-semibold text-foreground mb-4">Add Social Link</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="platform">Platform</Label>
                <Input id="platform" required placeholder="GitHub" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="url">URL</Label>
                <Input id="url" type="url" required placeholder="https://github.com/username" />
              </div>
  <div className="space-y-2">
    <Label htmlFor="sort_order">Sort Order</Label>
    <Input id="sort_order" type="number" defaultValue={0} />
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
