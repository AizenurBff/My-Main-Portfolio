import { getProfile, getSkills, getProjects, getExperiences, getEducation, getCertifications, getSocialLinks } from "@/lib/supabase/queries";

export default async function AdminDashboard() {
  const [profile, skills, projects, experiences, education, certifications, socials] = await Promise.all([
    getProfile(),
    getSkills(),
    getProjects(),
    getExperiences(),
    getEducation(),
    getCertifications(),
    getSocialLinks(),
  ]);

  const stats = [
    { label: "Profile", value: profile ? "1" : "0", href: "/admin/profile" },
    { label: "Skills", value: skills.length.toString(), href: "/admin/skills" },
    { label: "Projects", value: projects.length.toString(), href: "/admin/projects" },
    { label: "Experience", value: experiences.length.toString(), href: "/admin/experience" },
    { label: "Education", value: education.length.toString(), href: "/admin/education" },
    { label: "Certifications", value: certifications.length.toString(), href: "/admin/certifications" },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-foreground">Dashboard</h2>
        <p className="text-muted-foreground">Manage your portfolio content.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-6">
        {stats.map((stat) => (
          <a
            key={stat.label}
            href={stat.href}
            className="rounded-xl border border-border bg-card p-4 hover:border-primary/50 transition-colors"
          >
            <p className="text-xs font-medium text-muted-foreground">{stat.label}</p>
            <p className="text-2xl font-bold text-foreground">{stat.value}</p>
          </a>
        ))}
      </div>

      <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
        <h3 className="text-lg font-semibold text-foreground mb-4">Quick actions</h3>
        <div className="grid gap-3 md:grid-cols-4">
          <a href="/admin/projects" className="flex items-center justify-between rounded-md border border-border bg-background p-3 text-left hover:bg-accent transition-colors">
            <span className="text-sm text-foreground">Manage Projects</span>
            <span className="text-xs text-muted-foreground">Add/edit projects</span>
          </a>
          <a href="/admin/skills" className="flex items-center justify-between rounded-md border border-border bg-background p-3 text-left hover:bg-accent transition-colors">
            <span className="text-sm text-foreground">Manage Skills</span>
            <span className="text-xs text-muted-foreground">Add/edit skills</span>
          </a>
          <a href="/admin/profile" className="flex items-center justify-between rounded-md border border-border bg-background p-3 text-left hover:bg-accent transition-colors">
            <span className="text-sm text-foreground">Edit Profile</span>
            <span className="text-xs text-muted-foreground">Bio, photo, resume</span>
          </a>
          <a href="/admin/contact-messages" className="flex items-center justify-between rounded-md border border-border bg-background p-3 text-left hover:bg-accent transition-colors">
            <span className="text-sm text-foreground">Contact Messages</span>
            <span className="text-xs text-muted-foreground">View submissions</span>
          </a>
        </div>
      </div>

      {socials && socials.length > 0 && (
        <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-foreground mb-4">Social Links</h3>
          <div className="grid gap-2 md:grid-cols-3">
            {socials.map((s) => (
              <a
                key={s.id}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-md border border-border bg-background p-3 text-left text-sm text-foreground hover:bg-accent transition-colors"
              >
                {s.platform}
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
