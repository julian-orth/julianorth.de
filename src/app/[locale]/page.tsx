"use client";
import { useContext } from "react";
import { LocaleContext } from "./LocaleContext";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { ContactSection } from "@/components/sections/ContactSection";

export default function Page() {
  const localeContext = useContext(LocaleContext);
  if (!localeContext) throw new Error("LocaleContext not found");
  const { locale, t } = localeContext;

  return (
    <div className="min-h-screen bg-white dark:bg-[#0a0a0f] text-gray-900 dark:text-gray-100">
      <HeroSection t={t} />
      <AboutSection t={t} />
      <SkillsSection t={t} />
      <ExperienceSection t={t} />
      <ProjectsSection t={t} />
      <ContactSection t={t} />
    </div>
  );
}
