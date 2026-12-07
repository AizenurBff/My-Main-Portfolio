import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";

export async function GET() {
  const supabase = await createAdminClient();
  const { data, error } = await supabase
    .from("certifications")
    .select("*")
    .order("issue_date", { ascending: false });
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ certifications: data });
}

export async function POST(req: Request) {
  const supabase = await createAdminClient();
  const formData = await req.formData();

  const { data, error } = await supabase
    .from("certifications")
    .insert([
      {
        title: String(formData.get("title") || ""),
        organization: String(formData.get("organization") || ""),
        issue_date: String(formData.get("issue_date") || ""),
        expiry_date: String(formData.get("expiry_date") || "") || null,
        credential_id: String(formData.get("credential_id") || "") || null,
        credential_url: String(formData.get("credential_url") || "") || null,
        certificate_url: String(formData.get("certificate_url") || "") || null,
        description: String(formData.get("description") || "") || null,
      },
    ])
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ certification: data });
}

export async function DELETE(req: Request) {
  const supabase = await createAdminClient();
  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");

  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });

  const { error } = await supabase.from("certifications").delete().eq("id", id);
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ ok: true });
}
