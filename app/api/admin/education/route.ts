import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";

export async function GET() {
  const supabase = await createAdminClient();
  const { data, error } = await supabase
    .from("education")
    .select("*")
    .order("start_date", { ascending: false });
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ education: data });
}

export async function POST(req: Request) {
  const supabase = await createAdminClient();
  const formData = await req.formData();

  const { data, error } = await supabase
    .from("education")
    .insert([
      {
        institution: String(formData.get("institution") || ""),
        degree: String(formData.get("degree") || ""),
        field_of_study: String(formData.get("field_of_study") || "") || null,
        start_date: String(formData.get("start_date") || ""),
        end_date: String(formData.get("end_date") || "") || null,
        current: formData.get("current") === "on",
        gpa: String(formData.get("gpa") || "") || null,
        honors: String(formData.get("honors") || "") || null,
      },
    ])
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ education: data });
}

export async function DELETE(req: Request) {
  const supabase = await createAdminClient();
  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");

  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });

  const { error } = await supabase.from("education").delete().eq("id", id);
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ ok: true });
}
