"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  ArrowDownRight,
  ChevronDown,
  CornerRightDown,
  Github,
  Linkedin,
  MoveDown,
  Send,
} from "lucide-react";
import { ProtectedEmail } from "@/components/ProtectedEmail";

interface HeroSectionProps {
  t: {
    page: {
      hero: {
        greeting: string;
        greeting_intro: string;
        cta_button: string;
        projects_cta: string;
        intro: string;
      };
      roleLine: string;
      contact: {
        email_subject: string;
      };
    };
  };
}

export function HeroSection({ t }: HeroSectionProps) {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    let timeoutId: NodeJS.Timeout;

    const handleScroll = () => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        setIsVisible(window.scrollY < 100);
      }, 100);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      clearTimeout(timeoutId);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <section className="relative h-screen w-full flex items-center justify-center px-6 overflow-hidden">
      {/* Static gradient background */}
      <div className="absolute inset-0 w-full h-full overflow-hidden">
        {/* Base gradient layer - light mode uses light purple, dark mode uses dark purple */}
        <div className="absolute inset-0 bg-gradient-to-b from-purple-100/50 via-purple-50/30 to-white dark:from-purple-950/20 dark:via-purple-950/10 dark:to-[#0a0a0f]"></div>

        {/* Noise texture overlay */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIj48ZmlsdGVyIGlkPSJhIiB4PSIwIiB5PSIwIj48ZmVUdXJidWxlbmNlIGJhc2VGcmVxdWVuY3k9Ii43NSIgc3RpdGNoVGlsZXM9InN0aXRjaCIgdHlwZT0iZnJhY3RhbE5vaXNlIi8+PGZlQ29sb3JNYXRyaXggdHlwZT0ic2F0dXJhdGUiIHZhbHVlcz0iMCIvPjwvZmlsdGVyPjxwYXRoIGQ9Ik0wIDBoMzAwdjMwMEgweiIgZmlsdGVyPSJ1cmwoI2EpIiBvcGFjaXR5PSIuMDUiLz48L3N2Zz4=')] opacity-30 dark:opacity-30"></div>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto w-full h-full flex items-center py-16 px-6 sm:px-10">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center w-full">
          {/* Left: Text Content */}
          <div className="space-y-4 sm:space-y-6">
            <div className="space-y-2 sm:space-y-3">
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-black leading-tight">
                <span className="bg-gradient-to-r from-purple-600 via-violet-500 to-purple-400 dark:from-purple-400 dark:via-violet-400 dark:to-purple-500 bg-clip-text text-transparent">
                  Julian Orth
                </span>
              </h1>

              <h2 className="text-lg sm:text-xl md:text-2xl font-semibold text-gray-600 dark:text-gray-400">
                {t.page.roleLine}
              </h2>
            </div>

            <p className="text-base sm:text-lg text-gray-600 dark:text-gray-400 leading-relaxed max-w-lg">
              {t.page.hero.greeting_intro} {t.page.hero.intro}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-3 sm:gap-4 pt-1 sm:pt-2">
              <ProtectedEmail
                className="inline-flex items-center gap-2 px-5 py-2.5 sm:px-6 sm:py-3 bg-purple-600 rounded-md font-semibold text-sm sm:text-base text-white shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 transition-all duration-300 hover:scale-[1.02]"
                subject={t.page.contact.email_subject}
              >
                <Send className="w-4 h-4 sm:w-5 sm:h-5" />
                {t.page.hero.cta_button}
              </ProtectedEmail>

              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-5 py-2.5 sm:px-6 sm:py-3 bg-gray-100 dark:bg-white/5 backdrop-blur-sm border border-gray-300 dark:border-gray-600 rounded-md font-semibold text-sm sm:text-base text-gray-900 dark:text-white hover:bg-gray-200 dark:hover:bg-white/10 hover:border-gray-400 dark:hover:border-gray-400 transition-all duration-300"
              >
                {t.page.hero.projects_cta}
                <ArrowDownRight className="w-4 h-4 sm:w-5 sm:h-5" />
              </a>
            </div>

            {/* Social Links */}
            <div className="flex gap-2 sm:gap-3 pt-1 sm:pt-2">
              <a
                href="https://github.com/julian-orth"
                target="_blank"
                rel="noreferrer"
                className="w-11 h-11 flex items-center justify-center bg-gray-100 dark:bg-white/5 backdrop-blur-sm border border-gray-300 dark:border-gray-600 rounded-md hover:border-orange-400 hover:bg-gray-200 dark:hover:bg-white/10 transition-all duration-300"
                title="GitHub"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="https://linkedin.com/in/julian-orth"
                target="_blank"
                rel="noreferrer"
                className="w-11 h-11 flex items-center justify-center bg-gray-100 dark:bg-white/5 backdrop-blur-sm border border-gray-300 dark:border-gray-600 rounded-md hover:border-blue-400 hover:bg-gray-200 dark:hover:bg-white/10 transition-all duration-300"
                title="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Right: Image */}
          <div className="flex justify-center lg:justify-end order-first lg:order-last">
            <div className="relative w-48 h-48 sm:w-64 sm:h-64 lg:w-80 lg:h-80 bg-gradient-to-br from-gray-200 to-gray-100 dark:from-gray-900 dark:to-gray-800 overflow-hidden rounded-full border border-gray-300 dark:border-gray-700/50 shadow-2xl">
              <Image
                src="/images/julian-orth-profile.jpg"
                alt="Julian Orth"
                fill
                sizes="(max-width: 640px) 192px, (max-width: 1024px) 256px, 320px"
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator - Mouse with animated wheel */}
      {isVisible && (
        <button
          onClick={() => {
            window.scrollBy({
              top: window.innerHeight,
              behavior: "smooth",
            });
          }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10 cursor-pointer hover:scale-110 transition-transform duration-300 group"
          aria-label="Scroll down"
        >
          <div className="flex flex-col items-center gap-2">
            <span className="text-gray-600 dark:text-gray-300 text-[10px] font-medium tracking-wider uppercase group-hover:text-gray-900 dark:group-hover:text-white transition-colors">
              Scroll
            </span>

            {/* Mouse Shape */}
            <div className="w-5 h-8 border-2 border-gray-400 dark:border-gray-300/80 rounded-full flex items-start justify-center pt-1.5 group-hover:border-gray-900 dark:group-hover:border-white transition-colors">
              {/* Animated scroll wheel */}
              <div className="w-1 h-1 bg-gray-500 dark:bg-gray-200 rounded-full animate-scroll-down group-hover:bg-gray-900 dark:group-hover:bg-white"></div>
            </div>
          </div>
        </button>
      )}
    </section>
  );
}
