export type Profile = {
  id: string;
  full_name: string;
  title: string;
  bio: string;
  location?: string | null;
  email: string;
  avatar_url?: string | null;
  resume_url?: string | null;
  headline?: string | null;
  created_at: string;
  updated_at: string;
};

export type SkillCategory =
  | "frontend"
  | "backend"
  | "database"
  | "language"
  | "framework"
  | "tool"
  | "design";

export type Skill = {
  id: string;
  name: string;
  category: SkillCategory;
  icon?: string | null;
  created_at: string;
};

export type ProjectCategory = string;

export type Project = {
  id: string;
  title: string;
  description: string;
  short_description?: string | null;
  category: ProjectCategory;
  thumbnail_url?: string | null;
  github_url?: string | null;
  live_url?: string | null;
  details_url?: string | null;
  technologies: string[];
  featured: boolean;
  created_at: string;
  updated_at: string;
};

export type EmploymentType = "full-time" | "part-time" | "contract" | "freelance" | "internship";

export type Experience = {
  id: string;
  position: string;
  company: string;
  employment_type: EmploymentType;
  location?: string | null;
  start_date: string;
  end_date?: string | null;
  current: boolean;
  summary?: string | null;
  responsibilities: string[];
  achievements: string[];
  created_at: string;
  updated_at: string;
};

export type Education = {
  id: string;
  institution: string;
  degree: string;
  field_of_study?: string | null;
  start_date: string;
  end_date?: string | null;
  current: boolean;
  gpa?: string | null;
  honors?: string | null;
  created_at: string;
  updated_at: string;
};

export type Certification = {
  id: string;
  title: string;
  organization: string;
  issue_date: string;
  expiry_date?: string | null;
  credential_id?: string | null;
  credential_url?: string | null;
  certificate_url?: string | null;
  description?: string | null;
  created_at: string;
  updated_at: string;
};

export type SocialLink = {
  id: string;
  platform: string;
  url: string;
  icon?: string | null;
  label?: string | null;
  sort_order: number;
  created_at: string;
};

export type ContactMessage = {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  status: "new" | "read" | "replied" | "archived";
  created_at: string;
};

export type GithubStats = {
  username: string;
  public_repos: number;
  followers: number;
  following: number;
  total_contributions?: number;
  profile_url: string;
  updated_at: string;
};
