"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "@/lib/supabase/admin";
import {
  LayoutDashboard,
  User,
  Image,
  FileText,
  BarChart3,
  Mail,
  Link as LinkIcon,
  LogOut,
  ChevronRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const ADMIN_NAV = [
  { name: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { name: "Profile", href: "/admin/profile", icon: User },
  { name: "Projects", href: "/admin/projects", icon: FileText },
  { name: "Skills", href: "/admin/skills", icon: BarChart3 },
  { name: "Experience", href: "/admin/experience", icon: Image },
  { name: "Education", href: "/admin/education", icon: FileText },
  { name: "Certifications", href: "/admin/certifications", icon: BarChart3 },
  { name: "Social Links", href: "/admin/social-links", icon: LinkIcon },
  { name: "Contact Messages", href: "/admin/contact-messages", icon: Mail },
];

export default function AdminLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const pathname = usePathname();

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <aside
        className={[
          "fixed inset-y-0 left-0 z-30 w-64 bg-card border-r border-border transition-all duration-300",
          sidebarOpen ? "translate-x-0" : "-translate-x-full",
        ].join(" ")}
      >
        <div className="flex h-16 items-center justify-between px-6 border-b border-border">
          <h1 className="text-xl font-bold tracking-tight text-foreground">ADMIN</h1>
          <button
            onClick={() => setSidebarOpen((p) => !p)}
            className="rounded-md p-1.5 text-muted-foreground hover:text-primary transition-colors md:hidden"
            aria-label="Toggle sidebar"
          >
            <span className="sr-only">Toggle sidebar</span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              className="lucide lucide-menu h-5 w-5"
            >
              <path d="M4 5h16" />
              <path d="M4 12h16" />
              <path d="M4 19h16" />
            </svg>
          </button>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {ADMIN_NAV.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                className={[
                  "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-accent hover:text-primary",
                ].join(" ")}
              >
                <Icon className="h-4 w-4 shrink-0" />
                {item.name}
                <span className="ml-auto text-[10px] opacity-50">
                  <ChevronRight className="h-3 w-3" />
                </span>
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-border">
          <Button
            variant="destructive"
            size="sm"
            onClick={() => {
              void signOut();
            }}
            className="w-full"
          >
            <LogOut className="h-4 w-4 mr-2" /> Sign out
          </Button>
        </div>
      </aside>

      <div className="flex-1 overflow-hidden relative">
        <div className="absolute top-0 left-0 z-20 md:hidden">
          <button
            onClick={() => setSidebarOpen((p) => !p)}
            className="flex items-center gap-2 px-4 py-3 text-sm font-medium"
            aria-label="Open navigation"
          >
            <span className="sr-only">Open navigation</span>
            {sidebarOpen ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                className="lucide lucide-chevron-left h-4 w-4"
              >
                <path d="m15 18-6-6 6-6" />
              </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                className="lucide lucide-chevron-right h-4 w-4"
              >
                <path d="m9 18 6-6-6-6" />
              </svg>
            )}
            Menu
          </button>
        </div>

        <main className="flex-1 overflow-y-auto bg-muted/30 p-6 md:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
