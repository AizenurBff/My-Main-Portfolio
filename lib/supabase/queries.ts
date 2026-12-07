"use server";

import { createClient } from "@/lib/supabase/server";
import type {
  Profile,
  Skill,
  Project,
  Experience,
  Education,
  Certification,
  SocialLink,
} from "@/types/database";

function isConfigured() {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );
}

export async function getProfile(): Promise<Profile | null> {
  if (!isConfigured()) return null;
  try {
    const supabase = await createClient();
    const { data } = await supabase
      .from("profiles")
      .select("*")
      .limit(1)
      .single();
    return data ?? null;
  } catch {
    return null;
  }
}

export async function getSkills(): Promise<Skill[]> {
  if (!isConfigured()) return [];
  try {
    const supabase = await createClient();
    const { data } = await supabase
      .from("skills")
      .select("*")
      .order("category", { ascending: true });
    return (data ?? []) as Skill[];
  } catch {
    return [];
  }
}

export async function getProjects(): Promise<Project[]> {
  if (!isConfigured()) return [];
  try {
    const supabase = await createClient();
    const { data } = await supabase
      .from("projects")
      .select("*")
      .order("featured", { ascending: false })
      .order("created_at", { ascending: false });
    return (data ?? []) as Project[];
  } catch {
    return [];
  }
}

export async function getExperiences(): Promise<Experience[]> {
  if (!isConfigured()) return [];
  try {
    const supabase = await createClient();
    const { data } = await supabase
      .from("experiences")
      .select("*")
      .order("start_date", { ascending: false });
    return (data ?? []) as Experience[];
  } catch {
    return [];
  }
}

export async function getEducation(): Promise<Education[]> {
  if (!isConfigured()) return [];
  try {
    const supabase = await createClient();
    const { data } = await supabase
      .from("education")
      .select("*")
      .order("start_date", { ascending: false });
    return (data ?? []) as Education[];
  } catch {
    return [];
  }
}

export async function getCertifications(): Promise<Certification[]> {
  if (!isConfigured()) return [];
  try {
    const supabase = await createClient();
    const { data } = await supabase
      .from("certifications")
      .select("*")
      .order("issue_date", { ascending: false });
    return (data ?? []) as Certification[];
  } catch {
    return [];
  }
}

export async function getSocialLinks(): Promise<SocialLink[]> {
  if (!isConfigured()) return [];
  try {
    const supabase = await createClient();
    const { data } = await supabase
      .from("social_links")
      .select("*")
      .order("sort_order", { ascending: true });
    return (data ?? []) as SocialLink[];
  } catch {
    return [];
  }
}
