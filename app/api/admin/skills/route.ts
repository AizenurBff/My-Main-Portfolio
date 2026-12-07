import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";

export async function GET() {
  const supabase = await createAdminClient();
  const { data, error } = await supabase
    .from("skills")
    .select("*")
    .order("category", { ascending: true });
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ skills: data });
}

export async function POST(req: Request) {
  const supabase = await createAdminClient();
  const formData = await req.formData();

  const { data, error } = await supabase
    .from("skills")
    .insert([
      {
        name: String(formData.get("name") || ""),
        category: String(formData.get("category") || ""),
        icon: String(formData.get("icon") || "") || null,
      },
    ])
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ skill: data });
}

export async function DELETE(req: Request) {
  const supabase = await createAdminClient();
  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");

  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });

  const { error } = await supabase.from("skills").delete().eq("id", id);
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ ok: true });
}
