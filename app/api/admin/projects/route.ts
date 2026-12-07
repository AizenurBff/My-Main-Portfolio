import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";

export async function GET() {
  const supabase = await createAdminClient();
  const { data, error } = await supabase
    .from("projects")
    .select("*")
    .order("featured", { ascending: false })
    .order("created_at", { ascending: false });
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ projects: data });
}

export async function POST(req: Request) {
  const supabase = await createAdminClient();
  const formData = await req.formData();

  const technologiesRaw = formData.get("technologies");
  const technologies = technologiesRaw
    ? String(technologiesRaw).split(",").map((t) => t.trim()).filter(Boolean)
    : [];

  const { data, error } = await supabase
    .from("projects")
    .insert([
      {
        title: String(formData.get("title") || ""),
        description: String(formData.get("description") || ""),
        short_description: String(formData.get("short_description") || "") || null,
        category: String(formData.get("category") || ""),
        github_url: String(formData.get("github_url") || "") || null,
        live_url: String(formData.get("live_url") || "") || null,
        details_url: String(formData.get("details_url") || "") || null,
        featured: formData.get("featured") === "on",
        thumbnail_url: String(formData.get("thumbnail_url") || "") || null,
        technologies,
      },
    ])
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ project: data });
}

export async function PUT(req: Request) {
  const supabase = await createAdminClient();
  const formData = await req.formData();
  const id = String(formData.get("id") || "");

  const technologiesRaw = formData.get("technologies");
  const technologies = technologiesRaw
    ? String(technologiesRaw).split(",").map((t) => t.trim()).filter(Boolean)
    : [];

  const { data, error } = await supabase
    .from("projects")
    .update({
      title: String(formData.get("title") || ""),
      description: String(formData.get("description") || ""),
      short_description: String(formData.get("short_description") || "") || null,
      category: String(formData.get("category") || ""),
      github_url: String(formData.get("github_url") || "") || null,
      live_url: String(formData.get("live_url") || "") || null,
      details_url: String(formData.get("details_url") || "") || null,
      featured: formData.get("featured") === "on",
      thumbnail_url: String(formData.get("thumbnail_url") || "") || null,
      technologies,
    })
    .eq("id", id)
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ project: data });
}

export async function DELETE(req: Request) {
  const supabase = await createAdminClient();
  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");

  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });

  const { error } = await supabase.from("projects").delete().eq("id", id);
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ ok: true });
}
