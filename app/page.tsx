import { Navbar } from "@/components/layout/Navbar";
import { BackToTop } from "@/components/layout/BackToTop";
import { Hero } from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Projects from "@/components/sections/Projects";
import Experience from "@/components/sections/Experience";
import Education from "@/components/sections/Education";
import Certifications from "@/components/sections/Certifications";
import { GithubStats } from "@/components/sections/GithubStats";
import { Contact } from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";
import { Suspense } from "react";

export const metadata = {
  title: "Portfolio — Full-Stack Developer",
  description: "Premium personal portfolio of a full-stack developer and UI/UX designer.",
  openGraph: {
    title: "Portfolio — Full-Stack Developer",
    description: "Premium personal portfolio of a full-stack developer and UI/UX designer.",
    type: "website",
  },
};

export default function Home() {
  return (
    <div className="flex flex-col flex-1">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Suspense fallback={<div className="h-96" />}>
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Education />
          <Certifications />
          <GithubStats />
          <Contact />
        </Suspense>
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}
