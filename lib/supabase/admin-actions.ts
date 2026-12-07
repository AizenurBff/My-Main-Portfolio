"use server";

import { createAdminClient } from "@/lib/supabase/admin";
import { revalidatePath } from "next/cache";
import { z } from "zod";

// ---------- Profile ----------
export async function updateProfile(prevState: unknown, formData: FormData) {
  const supabase = await createAdminClient();

  const schema = z.object({
    full_name: z.string().min(2),
    title: z.string().min(2),
    bio: z.string().min(10),
    headline: z.string().optional(),
    location: z.string().optional(),
    email: z.string().email(),
    resume_url: z.string().optional(),
  });

  const parsed = schema.safeParse({
    full_name: formData.get("full_name"),
    title: formData.get("title"),
    bio: formData.get("bio"),
    headline: formData.get("headline"),
    location: formData.get("location"),
    email: formData.get("email"),
    resume_url: formData.get("resume_url") || undefined,
  });

  if (!parsed.success) {
    return { error: parsed.error.flatten().fieldErrors };
  }

  const { data, error } = await supabase
    .from("profiles")
    .upsert({
      id: "00000000-0000-0000-0000-000000000000",
      ...parsed.data,
    })
    .select()
    .single();

  if (error) return { error: { _form: [error.message] } };

  revalidatePath("/");
  revalidatePath("/admin/profile");
  return { ok: true, data };
}

// ---------- Skills ----------
export async function createSkill(prevState: unknown, formData: FormData) {
  const supabase = await createAdminClient();

  const schema = z.object({
    name: z.string().min(2),
    category: z.enum([
      "frontend",
      "backend",
      "database",
      "language",
      "framework",
      "tool",
      "design",
    ]),
    icon: z.string().optional(),
  });

  const parsed = schema.safeParse({
    name: formData.get("name"),
    category: formData.get("category"),
    icon: formData.get("icon") || undefined,
  });

  if (!parsed.success) {
    return { error: parsed.error.flatten().fieldErrors };
  }

  const { error } = await supabase.from("skills").insert([parsed.data]);

  if (error) return { error: { _form: [error.message] } };

  revalidatePath("/admin/skills");
  revalidatePath("/");
  return { ok: true };
}

export async function deleteSkill(id: string) {
  const supabase = await createAdminClient();
  const { error } = await supabase.from("skills").delete().eq("id", id);
  if (error) return { error: error.message };
  revalidatePath("/admin/skills");
  revalidatePath("/");
  return { ok: true };
}

// ---------- Projects ----------
export async function createProject(prevState: unknown, formData: FormData) {
  const supabase = await createAdminClient();

  const schema = z.object({
    title: z.string().min(2),
    description: z.string().min(10),
    short_description: z.string().optional(),
    category: z.string().min(1),
    github_url: z.string().optional().or(z.literal("")),
    live_url: z.string().optional().or(z.literal("")),
    details_url: z.string().optional().or(z.literal("")),
    featured: z.coerce.boolean(),
    thumbnail_url: z.string().optional().or(z.literal("")),
  });

  const raw = {
    title: formData.get("title"),
    description: formData.get("description"),
    short_description: formData.get("short_description") || undefined,
    category: formData.get("category"),
    github_url: formData.get("github_url") || undefined,
    live_url: formData.get("live_url") || undefined,
    details_url: formData.get("details_url") || undefined,
    featured: formData.get("featured") === "on",
    thumbnail_url: formData.get("thumbnail_url") || undefined,
  };

  const parsed = schema.safeParse(raw);
  if (!parsed.success) {
    return { error: parsed.error.flatten().fieldErrors };
  }

  const { error } = await supabase.from("projects").insert([parsed.data]);
  if (error) return { error: { _form: [error.message] } };

  revalidatePath("/admin/projects");
  revalidatePath("/");
  return { ok: true };
}

export async function deleteProject(id: string) {
  const supabase = await createAdminClient();
  const { error } = await supabase.from("projects").delete().eq("id", id);
  if (error) return { error: error.message };
  revalidatePath("/admin/projects");
  revalidatePath("/");
  return { ok: true };
}

export async function updateProject(
  id: string,
  prevState: unknown,
  formData: FormData
) {
  const supabase = await createAdminClient();

  const schema = z.object({
    title: z.string().min(2),
    description: z.string().min(10),
    short_description: z.string().optional(),
    category: z.string().min(1),
    github_url: z.string().optional().or(z.literal("")),
    live_url: z.string().optional().or(z.literal("")),
    details_url: z.string().optional().or(z.literal("")),
    featured: z.coerce.boolean(),
    thumbnail_url: z.string().optional().or(z.literal("")),
  });

  const raw = {
    title: formData.get("title"),
    description: formData.get("description"),
    short_description: formData.get("short_description") || undefined,
    category: formData.get("category"),
    github_url: formData.get("github_url") || undefined,
    live_url: formData.get("live_url") || undefined,
    details_url: formData.get("details_url") || undefined,
    featured: formData.get("featured") === "on",
    thumbnail_url: formData.get("thumbnail_url") || undefined,
  };

  const parsed = schema.safeParse(raw);
  if (!parsed.success) {
    return { error: parsed.error.flatten().fieldErrors };
  }

  const { error } = await supabase
    .from("projects")
    .update(parsed.data)
    .eq("id", id);
  if (error) return { error: { _form: [error.message] } };

  revalidatePath("/admin/projects");
  revalidatePath("/");
  return { ok: true };
}

// ---------- Experience ----------
export async function createExperience(prevState: unknown, formData: FormData) {
  const supabase = await createAdminClient();

  const schema = z.object({
    position: z.string().min(2),
    company: z.string().min(2),
    employment_type: z.enum([
      "full-time",
      "part-time",
      "contract",
      "freelance",
      "internship",
    ]),
    location: z.string().optional(),
    start_date: z.string().min(1),
    end_date: z.string().optional().or(z.literal("")),
    current: z.coerce.boolean(),
    summary: z.string().optional(),
    responsibilities: z.string().optional(),
    achievements: z.string().optional(),
  });

  const raw = {
    position: formData.get("position"),
    company: formData.get("company"),
    employment_type: formData.get("employment_type"),
    location: formData.get("location") || undefined,
    start_date: formData.get("start_date"),
    end_date: formData.get("end_date") || undefined,
    current: formData.get("current") === "on",
    summary: formData.get("summary") || undefined,
    responsibilities: formData.get("responsibilities") || undefined,
    achievements: formData.get("achievements") || undefined,
  };

  const parsed = schema.safeParse(raw);
  if (!parsed.success) {
    return { error: parsed.error.flatten().fieldErrors };
  }

  const insertData = {
    ...parsed.data,
    responsibilities: parsed.data.responsibilities
      ? parsed.data.responsibilities.split("\n").filter(Boolean)
      : [],
    achievements: parsed.data.achievements
      ? parsed.data.achievements.split("\n").filter(Boolean)
      : [],
  };

  const { error } = await supabase.from("experiences").insert([insertData]);
  if (error) return { error: { _form: [error.message] } };

  revalidatePath("/admin/experience");
  revalidatePath("/");
  return { ok: true };
}

export async function deleteExperience(id: string) {
  const supabase = await createAdminClient();
  const { error } = await supabase.from("experiences").delete().eq("id", id);
  if (error) return { error: error.message };
  revalidatePath("/admin/experience");
  revalidatePath("/");
  return { ok: true };
}

// ---------- Education ----------
export async function createEducation(prevState: unknown, formData: FormData) {
  const supabase = await createAdminClient();

  const schema = z.object({
    institution: z.string().min(2),
    degree: z.string().min(2),
    field_of_study: z.string().optional(),
    start_date: z.string().min(1),
    end_date: z.string().optional().or(z.literal("")),
    current: z.coerce.boolean(),
    gpa: z.string().optional(),
    honors: z.string().optional(),
  });

  const raw = {
    institution: formData.get("institution"),
    degree: formData.get("degree"),
    field_of_study: formData.get("field_of_study") || undefined,
    start_date: formData.get("start_date"),
    end_date: formData.get("end_date") || undefined,
    current: formData.get("current") === "on",
    gpa: formData.get("gpa") || undefined,
    honors: formData.get("honors") || undefined,
  };

  const parsed = schema.safeParse(raw);
  if (!parsed.success) {
    return { error: parsed.error.flatten().fieldErrors };
  }

  const { error } = await supabase.from("education").insert([parsed.data]);
  if (error) return { error: { _form: [error.message] } };

  revalidatePath("/admin/education");
  revalidatePath("/");
  return { ok: true };
}

export async function deleteEducation(id: string) {
  const supabase = await createAdminClient();
  const { error } = await supabase.from("education").delete().eq("id", id);
  if (error) return { error: error.message };
  revalidatePath("/admin/education");
  revalidatePath("/");
  return { ok: true };
}

// ---------- Certifications ----------
export async function createCertification(prevState: unknown, formData: FormData) {
  const supabase = await createAdminClient();

  const schema = z.object({
    title: z.string().min(2),
    organization: z.string().min(2),
    issue_date: z.string().min(1),
    expiry_date: z.string().optional().or(z.literal("")),
    credential_id: z.string().optional(),
    credential_url: z.string().optional().or(z.literal("")),
    certificate_url: z.string().optional().or(z.literal("")),
    description: z.string().optional(),
  });

  const raw = {
    title: formData.get("title"),
    organization: formData.get("organization"),
    issue_date: formData.get("issue_date"),
    expiry_date: formData.get("expiry_date") || undefined,
    credential_id: formData.get("credential_id") || undefined,
    credential_url: formData.get("credential_url") || undefined,
    certificate_url: formData.get("certificate_url") || undefined,
    description: formData.get("description") || undefined,
  };

  const parsed = schema.safeParse(raw);
  if (!parsed.success) {
    return { error: parsed.error.flatten().fieldErrors };
  }

  const { error } = await supabase.from("certifications").insert([parsed.data]);
  if (error) return { error: { _form: [error.message] } };

  revalidatePath("/admin/certifications");
  revalidatePath("/");
  return { ok: true };
}

export async function deleteCertification(id: string) {
  const supabase = await createAdminClient();
  const { error } = await supabase.from("certifications").delete().eq("id", id);
  if (error) return { error: error.message };
  revalidatePath("/admin/certifications");
  revalidatePath("/");
  return { ok: true };
}

// ---------- Social Links ----------
export async function createSocialLink(prevState: unknown, formData: FormData) {
  const supabase = await createAdminClient();

  const schema = z.object({
    platform: z.string().min(2),
    url: z.string().min(1),
    icon: z.string().optional(),
    label: z.string().optional(),
    sort_order: z.coerce.number().default(0),
  });

  const parsed = schema.safeParse({
    platform: formData.get("platform"),
    url: formData.get("url"),
    icon: formData.get("icon") || undefined,
    label: formData.get("label") || undefined,
    sort_order: formData.get("sort_order"),
  });

  if (!parsed.success) {
    return { error: parsed.error.flatten().fieldErrors };
  }

  const { error } = await supabase.from("social_links").insert([parsed.data]);
  if (error) return { error: { _form: [error.message] } };

  revalidatePath("/admin/social-links");
  revalidatePath("/");
  return { ok: true };
}

export async function deleteSocialLink(id: string) {
  const supabase = await createAdminClient();
  const { error } = await supabase.from("social_links").delete().eq("id", id);
  if (error) return { error: error.message };
  revalidatePath("/admin/social-links");
  revalidatePath("/");
  return { ok: true };
}

// ---------- Contact Messages ----------
export async function updateContactMessageStatus(
  id: string,
  status: "new" | "read" | "replied" | "archived"
) {
  const supabase = await createAdminClient();
  const { error } = await supabase
    .from("contact_messages")
    .update({ status })
    .eq("id", id);
  if (error) return { error: error.message };
  revalidatePath("/admin/contact-messages");
  return { ok: true };
}

export async function deleteContactMessage(id: string) {
  const supabase = await createAdminClient();
  const { error } = await supabase.from("contact_messages").delete().eq("id", id);
  if (error) return { error: error.message };
  revalidatePath("/admin/contact-messages");
  return { ok: true };
}
