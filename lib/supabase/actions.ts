"use server";

import { createClient } from "@/lib/supabase/server";
import { z } from "zod";

const contactSchema = z.object({
  name: z
    .string()
    .min(2, "Name must be at least 2 characters.")
    .max(100),
  email: z.string().email("Please enter a valid email address."),
  subject: z.string().min(1, "Subject is required.").max(200),
  message: z
    .string()
    .min(10, "Message must be at least 10 characters.")
    .max(5000),
});

export type ContactFormValues = z.infer<typeof contactSchema>;

export async function submitContactMessage(
  prevState: unknown,
  formData: FormData
) {
  const supabase = await createClient();

  const raw = {
    name: String(formData.get("name") || ""),
    email: String(formData.get("email") || ""),
    subject: String(formData.get("subject") || ""),
    message: String(formData.get("message") || ""),
  };

  const parsed = contactSchema.safeParse(raw);
  if (!parsed.success) {
    return { error: parsed.error.flatten().fieldErrors };
  }

  const { error } = await supabase
    .from("contact_messages")
    .insert([
      {
        name: parsed.data.name,
        email: parsed.data.email,
        subject: parsed.data.subject,
        message: parsed.data.message,
      },
    ])
    .select()
    .single();

  if (error) {
    return { error: { _form: [error.message] } };
  }

  return { ok: true };
}
