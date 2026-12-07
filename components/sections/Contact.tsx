"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { submitContactMessage } from "@/lib/supabase/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/form";
import { Label } from "@/components/ui/form";
import { Textarea } from "@/components/ui/form";

const schema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().email("Please enter a valid email address."),
  subject: z.string().min(1, "Subject is required."),
  message: z.string().min(10, "Message must be at least 10 characters."),
});

type ContactValues = z.infer<typeof schema>;

export function Contact() {
  const form = useForm<ContactValues>({ resolver: zodResolver(schema) });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [formError, setFormError] = useState<string | null>(null);

  async function onSubmit(values: ContactValues) {
    setStatus("submitting");
    setFormError(null);

    const fd = new FormData();
    fd.append("name", values.name);
    fd.append("email", values.email);
    fd.append("subject", values.subject);
    fd.append("message", values.message);

    const result = await submitContactMessage(null as unknown as never, fd);

    if (result?.ok) {
      setStatus("success");
      form.reset();
    } else {
      setStatus("error");
      setFormError(
        (result as { _form?: string[] })?._form?.[0] ||
          "Something went wrong. Please try again."
      );
    }
  }

  return (
    <section id="contact" className="py-24 lg:py-32">
      <div className="mx-auto max-w-3xl px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-4">
            Get in Touch
          </h2>
          <p className="text-muted-foreground">
            Have a project in mind or just want to say hello? Send a message
            and I&apos;ll get back to you.
          </p>
        </div>

        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5" noValidate>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="name">Full name</Label>
              <Input
                id="name"
                placeholder="Your name"
                {...form.register("name")}
                disabled={status === "submitting"}
              />
              {form.formState.errors.name && (
                <p className="text-xs text-destructive">{form.formState.errors.name.message}</p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email address</Label>
              <Input
                id="email"
                type="email"
                placeholder="you@example.com"
                {...form.register("email")}
                disabled={status === "submitting"}
              />
              {form.formState.errors.email && (
                <p className="text-xs text-destructive">{form.formState.errors.email.message}</p>
              )}
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="subject">Subject</Label>
            <Input
              id="subject"
              placeholder="What&apos;s this about?"
              {...form.register("subject")}
              disabled={status === "submitting"}
            />
            {form.formState.errors.subject && (
              <p className="text-xs text-destructive">{form.formState.errors.subject.message}</p>
            )}
          </div>
          <div className="space-y-2">
            <Label htmlFor="message">Message</Label>
            <Textarea
              id="message"
              placeholder="Tell me about your project..."
              rows={5}
              {...form.register("message")}
              disabled={status === "submitting"}
            />
            {form.formState.errors.message && (
              <p className="text-xs text-destructive">{form.formState.errors.message.message}</p>
            )}
          </div>

          {formError && (
            <div className="rounded-lg bg-destructive/10 border border-destructive/20 p-4 text-sm text-destructive">
              {formError}
            </div>
          )}

          <Button
            type="submit"
            disabled={status === "submitting"}
            className="w-full md:w-auto"
          >
            {status === "submitting" ? "Sending…" : "Send Message"}
          </Button>
        </form>

        {status === "success" && (
          <div className="mt-8 rounded-lg bg-green-500/10 border border-green-500/20 p-4 text-sm text-green-500">
            Thank you! Your message has been sent successfully.
          </div>
        )}
      </div>
    </section>
  );
}
