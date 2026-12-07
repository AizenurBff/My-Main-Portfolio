"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/form";
import { Label } from "@/components/ui/form";
import { Textarea } from "@/components/ui/form";

const schema = z.object({
  full_name: z.string().min(2, "Name must be at least 2 characters."),
  title: z.string().min(2, "Title is required."),
  bio: z.string().min(10, "Bio must be at least 10 characters."),
  headline: z.string().optional(),
  location: z.string().optional(),
  email: z.string().email("Invalid email address."),
  resume_url: z.string().url("Invalid URL.").optional().or(z.literal("")),
});

type ProfileValues = z.infer<typeof schema>;

export default function ProfilePage() {
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<boolean>(false);

  const form = useForm<ProfileValues>({
    defaultValues: {
      full_name: "",
      title: "",
      bio: "",
      headline: "",
      location: "",
      email: "",
      resume_url: "",
    },
    resolver: zodResolver(schema),
  });

  useEffect(() => {
    // In a real app, this would fetch from an API route
    // For now, the form starts empty and the user fills it in
  }, []);

  async function onSubmit(values: ProfileValues) {
    setError(null);
    setSuccess(false);

    const formData = new FormData();
    formData.append("full_name", values.full_name);
    formData.append("title", values.title);
    formData.append("bio", values.bio);
    formData.append("headline", values.headline || "");
    formData.append("location", values.location || "");
    formData.append("email", values.email);
    formData.append("resume_url", values.resume_url || "");

    // Call the server action via a form action
    // Since this is a client component, we use the action prop on the form
  }

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-foreground">Profile</h2>
        <p className="text-muted-foreground">Manage your personal information.</p>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-foreground mb-4">Profile Photo</h3>
          <p className="text-sm text-muted-foreground mb-4">
            Upload your profile photo to Supabase Storage. Set NEXT_PUBLIC_AVATAR_URL
            to the public URL of your uploaded image.
          </p>
          <div className="flex flex-col items-center gap-4">
            <div className="w-32 h-32 rounded-full border border-border bg-muted flex items-center justify-center overflow-hidden">
              <span className="text-muted-foreground text-lg">No photo</span>
            </div>
            <Input type="file" accept="image/*" className="block w-full text-sm text-muted-foreground" />
            <p className="text-xs text-muted-foreground">
              Recommended: 1:1 aspect ratio, min 600x600px
            </p>
          </div>
        </div>

        <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-foreground mb-4">Profile Information</h3>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="full_name">Full name</Label>
              <Input id="full_name" placeholder="Your name" {...form.register("full_name")} />
              {form.formState.errors.full_name && (
                <p className="text-xs text-destructive">{form.formState.errors.full_name.message}</p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="title">Professional title</Label>
              <Input id="title" placeholder="Full-Stack Developer" {...form.register("title")} />
              {form.formState.errors.title && (
                <p className="text-xs text-destructive">{form.formState.errors.title.message}</p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="headline">Headline (short tagline)</Label>
              <Input id="headline" placeholder="Building accessible web apps" {...form.register("headline")} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="bio">Bio</Label>
              <Textarea id="bio" rows={4} placeholder="Tell us about yourself..." {...form.register("bio")} />
              {form.formState.errors.bio && (
                <p className="text-xs text-destructive">{form.formState.errors.bio.message}</p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="location">Location</Label>
              <Input id="location" placeholder="City, Country" {...form.register("location")} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" placeholder="you@example.com" {...form.register("email")} />
              {form.formState.errors.email && (
                <p className="text-xs text-destructive">{form.formState.errors.email.message}</p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="resume_url">Resume URL</Label>
              <Input id="resume_url" placeholder="https://..." {...form.register("resume_url")} />
            </div>
            <Button type="submit" className="w-full">
              Save Profile
            </Button>
          </form>
        </div>
      </div>

      {error && (
        <div className="rounded-md bg-destructive/10 border border-destructive/20 p-4 text-xs text-destructive">
          {error}
        </div>
      )}
      {success && (
        <div className="rounded-md bg-green-500/10 border border-green-500/20 p-4 text-xs text-green-500">
          Profile saved successfully.
        </div>
      )}
    </div>
  );
}
