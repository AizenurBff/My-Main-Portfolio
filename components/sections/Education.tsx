import { getEducation } from "@/lib/supabase/queries";
import { placeholderEducation } from "@/lib/placeholder";
import type { Education } from "@/types/database";
import { Card, CardContent } from "@/components/ui/card";

export default async function Education() {
  const supabaseEducation = await getEducation();
  const items: Education[] =
    supabaseEducation.length > 0
      ? (supabaseEducation as unknown as Education[])
      : (placeholderEducation as unknown as Education[]);

  return (
    <section id="education" className="py-24 lg:py-32 bg-muted/30">
      <div className="mx-auto max-w-4xl px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-4">
            Education
          </h2>
          <p className="text-muted-foreground">Academic background.</p>
        </div>

        <div className="grid gap-6">
          {items.map((edu) => (
            <Card key={edu.id} className="border-border">
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-semibold text-foreground">
                      {edu.degree}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {edu.institution}
                    </p>
                    {edu.field_of_study && (
                      <p className="text-sm text-muted-foreground">
                        {edu.field_of_study}
                      </p>
                    )}
                  </div>
                  <div className="text-right">
                    <span className="text-sm font-medium text-primary block">
                      {new Date(edu.start_date).toLocaleDateString(undefined, {
                        month: "short",
                        year: "numeric",
                      })}
                    </span>
                    {edu.end_date ? (
                      <>
                        <span className="text-xs text-muted-foreground block">
                          —
                        </span>
                        <span className="text-sm font-medium text-primary block">
                          {new Date(edu.end_date).toLocaleDateString(undefined, {
                            month: "short",
                            year: "numeric",
                          })}
                        </span>
                      </>
                    ) : (
                      <span className="text-sm font-medium text-primary block">
                        Present
                      </span>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
