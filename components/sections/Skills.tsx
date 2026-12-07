import { getSkills } from "@/lib/supabase/queries";
import { placeholderSkills } from "@/lib/placeholder";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

const CATEGORY_LABELS: Record<string, string> = {
  frontend: "Frontend Development",
  backend: "Backend Development",
  database: "Database Management",
  language: "Programming Languages",
  framework: "Frameworks & Libraries",
  tool: "Development Tools",
  design: "UI/UX Design",
};

export default async function Skills() {
  const supabaseSkills = await getSkills();
  const skills = supabaseSkills.length > 0 ? supabaseSkills : placeholderSkills;

  const byCategory = Object.groupBy(
    skills,
    (s) => s.category
  ) as Record<string, typeof skills>;

  return (
    <section id="skills" className="py-24 lg:py-32 bg-muted/30">
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-4">
            Skills &amp; Technologies
          </h2>
          <p className="text-muted-foreground">
            Technologies I work with, organized by category. I avoid
            exaggerated proficiency claims and focus on tools I use regularly.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {Object.entries(byCategory).map(([category, skills]) => (
            <Card key={category} className="border-border hover:border-primary/50 transition-colors">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-foreground mb-4">
                  {CATEGORY_LABELS[category] || category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {skills.map((skill) => (
                    <Badge key={skill.name} variant="outline">
                      {skill.name}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
