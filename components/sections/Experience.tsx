import { getExperiences } from "@/lib/supabase/queries";
import { placeholderExperiences } from "@/lib/placeholder";
import type { Experience } from "@/types/database";
import { ChevronRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default async function Experience() {
  const supabaseExperiences = await getExperiences();
  const jobs: Experience[] =
    supabaseExperiences.length > 0
      ? (supabaseExperiences as unknown as Experience[])
      : (placeholderExperiences as unknown as Experience[]);

  return (
    <section id="experience" className="py-24 lg:py-32">
      <div className="mx-auto max-w-4xl px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-4">
            Experience
          </h2>
          <p className="text-muted-foreground">Professional history.</p>
        </div>

        <div className="relative space-y-16">
          <span className="absolute left-[54px] top-0 bottom-0 w-[1px] bg-border" />

          {jobs.map((job, i) => {
            const isLast = i === jobs.length - 1;
            return (
              <div key={job.id} className="relative pl-14 md:pl-16">
                {!isLast && (
                  <span className="absolute left-[54px] top-[48px] -bottom-[48px] w-[1px] bg-border" />
                )}
                <div className="absolute left-[44px] top-2 w-3 h-3 rounded-full bg-primary border border-background" />
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-foreground">
                      {job.position}
                    </span>
                    {job.current && (
                      <Badge variant="outline" className="text-xs">
                        Current
                      </Badge>
                    )}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <span>{job.company}</span>
                    <span className="w-px h-3 bg-muted mx-2" />
                    <span>{job.employment_type}</span>
                    <span className="w-px h-3 bg-muted mx-2" />
                    <span>
                      {new Date(job.start_date).toLocaleDateString(undefined, {
                        month: "short",
                        year: "numeric",
                      })}
                    </span>
                    {job.end_date ? (
                      <>
                        <span className="mx-2 text-muted-foreground">—</span>
                        <span className="mx-2">
                          {new Date(job.end_date).toLocaleDateString(undefined, {
                            month: "short",
                            year: "numeric",
                          })}
                        </span>
                      </>
                    ) : (
                      <span className="mx-2 text-muted-foreground">— Present</span>
                    )}
                  </div>
                  {job.location && (
                    <p className="text-sm text-muted-foreground">
                      {job.location}
                    </p>
                  )}
                  {job.summary && (
                    <p className="text-sm text-foreground leading-relaxed">
                      {job.summary}
                    </p>
                  )}
                  {job.responsibilities.length > 0 && (
                    <>
                      <h4 className="text-sm font-semibold text-foreground mt-2">
                        Responsibilities
                      </h4>
                      <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                        {job.responsibilities.map((r) => (
                          <li key={r}>{r}</li>
                        ))}
                      </ul>
                    </>
                  )}
                  {job.achievements.length > 0 && (
                    <>
                      <h4 className="text-sm font-semibold text-foreground mt-2">
                        Achievements
                      </h4>
                      <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                        {job.achievements.map((a) => (
                          <li key={a}>
                            <ChevronRight className="inline h-3 w-3 mr-1.5 text-primary shrink-0" />
                            {a}
                          </li>
                        ))}
                      </ul>
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
