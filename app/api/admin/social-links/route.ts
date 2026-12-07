import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";

export async function GET() {
  const supabase = await createAdminClient();
  const { data, error } = await supabase
    .from("social_links")
    .select("*")
    .order("sort_order", { ascending: true });
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ social_links: data });
}

export async function POST(req: Request) {
  const supabase = await createAdminClient();
  const formData = await req.formData();

  const { data, error } = await supabase
    .from("social_links")
    .insert([
      {
        platform: String(formData.get("platform") || ""),
        url: String(formData.get("url") || ""),
        icon: String(formData.get("icon") || "") || null,
        label: String(formData.get("label") || "") || null,
        sort_order: Number(formData.get("sort_order")) || 0,
      },
    ])
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ social_link: data });
}

export async function DELETE(req: Request) {
  const supabase = await createAdminClient();
  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");

  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });

  const { error } = await supabase.from("social_links").delete().eq("id", id);
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ ok: true });
}
