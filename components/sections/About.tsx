import { Mail, MapPin } from "lucide-react";
import { getProfile } from "@/lib/supabase/queries";
import { placeholderProfile } from "@/lib/placeholder";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default async function About() {
  const supabaseProfile = await getProfile();
  const p = supabaseProfile ?? placeholderProfile;

  return (
    <section id="about" className="py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-4">
            About Me
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            {p.bio}
          </p>
        </div>

        <div className="grid gap-12 lg:grid-cols-2 items-start">
          <div className="space-y-8">
            <div>
              <h3 className="text-xl font-semibold text-foreground mb-3">
                Background
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                I&apos;m a developer focused on building accessible,
                performant, and maintainable web applications. My approach
                combines clean code with deliberate design, ensuring that the
                products I ship are both useful and pleasant to use.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-foreground mb-3">
                Development interests
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                I enjoy working across the full stack — from crafting
                responsive user interfaces to designing APIs and database
                schemas. I&apos;m particularly interested in developer
                experience, web performance, and accessible interfaces.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-foreground mb-3">
                Career goals
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                My goal is to keep shipping meaningful products, grow as an
                engineer, and contribute to teams that value quality,
                collaboration, and thoughtful engineering.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-foreground mb-3">
                Professional strengths
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Strong problem-solving, attention to detail, clear
                communication, and a commitment to shipping reliable,
                well-tested code.
              </p>
            </div>
          </div>

          <Card className="border-border">
            <CardHeader>
              <CardTitle className="text-lg">{p.full_name}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3 text-sm">
                <MapPin className="h-4 w-4 text-muted-foreground" />
                <span className="text-muted-foreground">{p.location}</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Mail className="h-4 w-4 text-muted-foreground" />
                <a
                  href={`mailto:${p.email}`}
                  className="text-primary hover:underline"
                >
                  {p.email}
                </a>
              </div>
              <div className="pt-4 border-t border-border">
                <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Role
                </span>
                <p className="text-foreground font-medium">{p.title}</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
