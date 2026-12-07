import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { getCertifications } from "@/lib/supabase/queries";
import { placeholderCertifications } from "@/lib/placeholder";
import type { Certification } from "@/types/database";
import { Card, CardContent } from "@/components/ui/card";

export default async function Certifications() {
  const supabaseCerts = await getCertifications();
  const items: Certification[] =
    supabaseCerts.length > 0
      ? (supabaseCerts as unknown as Certification[])
      : (placeholderCertifications as unknown as Certification[]);

  return (
    <section id="certifications" className="py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-4">
            Certifications
          </h2>
          <p className="text-muted-foreground">Verified credentials.</p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {items.map((cert) => (
            <Card key={cert.id} className="border-border hover:border-primary/50 transition-colors">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-foreground mb-1">
                  {cert.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  {cert.organization}
                </p>
                <p className="text-sm text-muted-foreground mb-4">
                  Issued{" "}
                  <time>
                    {new Date(cert.issue_date).toLocaleDateString(undefined, {
                      month: "long",
                      year: "numeric",
                    })}
                  </time>
                </p>
                <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                  {cert.credential_url ? (
                    <a
                      href={cert.credential_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-primary text-sm font-medium hover:underline"
                    >
                      Verify credential <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <span className="text-xs text-muted-foreground">
                      No verification link available
                    </span>
                  )}
                  {cert.certificate_url && (
                    <Link
                      href={cert.certificate_url}
                      className="mt-2 sm:mt-0 inline-flex items-center gap-2 text-xs text-primary hover:underline"
                    >
                      View certificate <ExternalLink className="h-3.5 w-3.5" />
                    </Link>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
