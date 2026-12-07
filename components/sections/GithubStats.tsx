"use client";

import { useEffect, useState } from "react";
import { GitBranch } from "lucide-react";

export function GithubStats() {
  const [stats, setStats] = useState<{
    username: string;
    public_repos: number;
    followers: number;
    following: number;
    profile_url: string;
  } | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    const username = process.env.NEXT_PUBLIC_GITHUB_USERNAME || "yourusername";
    fetch(`https://api.github.com/users/${username}`, {
      headers: { Accept: "application/vnd.github+json" },
    })
      .then((res) => {
        if (!res.ok) throw new Error("GitHub API unavailable");
        return res.json();
      })
      .then((data) => {
        setStats({
          username: data.login,
          public_repos: data.public_repos ?? 0,
          followers: data.followers ?? 0,
          following: data.following ?? 0,
          profile_url: data.html_url,
        });
      })
      .catch(() => setError(true));
  }, []);

  if (error) {
    return (
      <section id="github" className="py-24 lg:py-32">
        <div className="mx-auto max-w-4xl px-6">
          <div className="bg-card border border-border rounded-xl p-8 text-center">
            <h2 className="text-3xl font-bold text-foreground mb-2">GitHub</h2>
            <p className="text-muted-foreground">
              Unable to load GitHub statistics at this time.
            </p>
          </div>
        </div>
      </section>
    );
  }

  const resolvedUsername = process.env.NEXT_PUBLIC_GITHUB_USERNAME || "yourusername";

  return (
    <section id="github" className="py-24 lg:py-32 bg-muted/30">
      <div className="mx-auto max-w-4xl px-6">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-4">
            GitHub
          </h2>
          <p className="text-muted-foreground">Open source activity.</p>
        </div>

        <div className="grid gap-4 md:grid-cols-4">
          {[
            { label: "Public Repos", value: stats?.public_repos ?? "--" },
            { label: "Followers", value: stats?.followers ?? "--" },
            { label: "Following", value: stats?.following ?? "--" },
          ].map((item) => (
            <div key={item.label} className="bg-card border border-border rounded-xl p-6">
              <p className="text-sm text-muted-foreground mb-1">
                {item.label}
              </p>
              <p className="text-2xl font-bold text-foreground">
                {item.value}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <a
            href={stats?.profile_url || `https://github.com/${resolvedUsername}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 text-primary font-medium hover:underline"
          >
            <GitBranch className="h-4 w-4" /> View profile on GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
