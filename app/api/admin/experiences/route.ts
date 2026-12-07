import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";

export async function GET() {
  const supabase = await createAdminClient();
  const { data, error } = await supabase
    .from("experiences")
    .select("*")
    .order("start_date", { ascending: false });
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ experiences: data });
}

export async function POST(req: Request) {
  const supabase = await createAdminClient();
  const formData = await req.formData();

  const { data, error } = await supabase
    .from("experiences")
    .insert([
      {
        position: String(formData.get("position") || ""),
        company: String(formData.get("company") || ""),
        employment_type: String(formData.get("employment_type") || ""),
        location: String(formData.get("location") || "") || null,
        start_date: String(formData.get("start_date") || ""),
        end_date: String(formData.get("end_date") || "") || null,
        current: formData.get("current") === "on",
        summary: String(formData.get("summary") || "") || null,
        responsibilities: String(formData.get("responsibilities") || "")
          .split("\n")
          .filter(Boolean),
        achievements: String(formData.get("achievements") || "")
          .split("\n")
          .filter(Boolean),
      },
    ])
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ experience: data });
}

export async function DELETE(req: Request) {
  const supabase = await createAdminClient();
  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");

  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });

  const { error } = await supabase.from("experiences").delete().eq("id", id);
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ ok: true });
}
