import { notFound } from "next/navigation";
import Link from "next/link";
import {
  GitBranch,
  ExternalLink,
  ArrowLeft,
  Calendar,
  Code2,
  Sparkles,
} from "lucide-react";
import type { Metadata } from "next";
import ProjectImages from "@/components/ProjectImages";

interface ProjectData {
  slug: string;
  titleKey: string;
  descriptionKey: string;
  link: string;
  github: string;
  tags: string[];
  images: string[];
  featuresKey: string;
  technicalDetailsKey: string;
  year: string;
  roleKey: string;
}

const projects: ProjectData[] = [
  {
    slug: "ai-movie-recommender",
    titleKey: "movieRecommender",
    descriptionKey: "movieRecommenderDesc",
    link: "https://popcornai-ai-movie-recommender.vercel.app/",
    github: "https://github.com/julian-orth/ai-movie-recommender",
    tags: ["React", "TypeScript", "OpenAI", "Firebase"],
    images: [
      "/images/projects/popcornai_screenshot.png",
      "/images/projects/popcorinai_screenshot2.png",
    ],
    featuresKey: "movieRecommenderFeatures",
    technicalDetailsKey: "movieRecommenderTech",
    year: "2026",
    roleKey: "fullStackDev",
  },
  {
    slug: "frontend-toolkit",
    titleKey: "frontendToolkit",
    descriptionKey: "frontendToolkitDesc",
    link: "https://frontend-toolkit-vercel.vercel.app/",
    github: "https://github.com/julian-orth/frontend-toolkit",
    tags: ["React", "Next.js", "TypeScript", "Tailwind"],
    images: [
      "/images/projects/developertools_screenshot2.png",
      "/images/projects/developertools_screenshot.png",
    ],
    featuresKey: "frontendToolkitFeatures",
    technicalDetailsKey: "frontendToolkitTech",
    year: "2025",
    roleKey: "fullStackDevDesign",
  },
];

export async function generateStaticParams() {
  const locales = ["de", "en", "by"];

  return locales.flatMap((locale) =>
    projects.map((project) => ({
      locale,
      slug: project.slug,
    })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; locale: string }>;
}): Promise<Metadata> {
  const { slug, locale } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  const projectTitles: Record<string, Record<string, string>> = {
    movieRecommender: {
      de: "AI Movie Recommender",
      en: "AI Movie Recommender",
      by: "AI Movie Recommender",
    },
    frontendToolkit: {
      de: "Frontend Toolkit",
      en: "Frontend Toolkit",
      by: "Frontend Toolkit",
    },
  };

  const projectDescriptions: Record<string, Record<string, string>> = {
    movieRecommenderDesc: {
      de: "KI-gestützte Filmempfehlungsplattform mit stimmungsbasierter Suche, personalisierten Vorschlägen und Firebase-Authentifizierung.",
      en: "AI-powered movie recommendation platform with mood-based search, personalized suggestions, and Firebase authentication.",
      by: "KI-gstützte Filmempfehlungsplattform mid stimmungsbasierter Suach, personalisierten Vorschlägen und Firebase-Authentifizierung.",
    },
    frontendToolkitDesc: {
      de: "Datenschutzfreundliche Sammlung von über 21 Entwickler-Tools inkl. JSON-Formatter, UUID-Generator, Base64-Encoder – alles clientseitig.",
      en: "Privacy-first collection of 21+ developer utilities including JSON formatter, UUID generator, Base64 encoder – all client-side.",
      by: "Datenschutzfreundliche Sammlung vo über 21 Entwickla-Tools inkl. JSON-Formatter, UUID-Generator, Base64-Encoder – ois clientseitig.",
    },
  };

  const metaTitles: Record<string, string> = {
    de: "Projektdetails",
    en: "Project Details",
    by: "Projekt-Details",
  };

  const title = projectTitles[project.titleKey]?.[locale] || project.titleKey;
  const description =
    projectDescriptions[project.descriptionKey]?.[locale] ||
    project.descriptionKey;
  const suffix = metaTitles[locale] || metaTitles.en;

  return {
    title: `${title} – ${suffix} | Julian Orth`,
    description: description,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string; locale: string }>;
}) {
  const { slug, locale } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  const translations: Record<string, any> = {
    de: {
      backToProjects: "Zurück zu Projekten",
      liveDemo: "Live Demo",
      viewCode: "Code ansehen",
      projectDetails: "Projektdetails",
      year: "Jahr",
      role: "Rolle",
      technologies: "Technologien",
      keyFeatures: "Hauptmerkmale",
      technicalImplementation: "Technische Umsetzung",
      projectImages: "Screenshots",
    },
    en: {
      backToProjects: "Back to Projects",
      liveDemo: "Live Demo",
      viewCode: "View Code",
      projectDetails: "Project Details",
      year: "Year",
      role: "Role",
      technologies: "Technologies",
      keyFeatures: "Key Features",
      technicalImplementation: "Technical Implementation",
      projectImages: "Screenshots",
    },
    by: {
      backToProjects: "Zruck zu de Projekte",
      liveDemo: "Live Demo",
      viewCode: "Code oschaua",
      projectDetails: "Projekt-Details",
      year: "Johr",
      role: "Rolle",
      technologies: "Technologien",
      keyFeatures: "Hoiptmerkmale",
      technicalImplementation: "Technische Umsetzung",
      projectImages: "Screenshots",
    },
  };

  const t = translations[locale] || translations.en;

  const projectTitles: Record<string, Record<string, string>> = {
    movieRecommender: {
      de: "AI Movie Recommender",
      en: "AI Movie Recommender",
      by: "AI Movie Recommender",
    },
    frontendToolkit: {
      de: "Frontend Toolkit",
      en: "Frontend Toolkit",
      by: "Frontend Toolkit",
    },
  };

  const projectDescriptions: Record<string, Record<string, string>> = {
    movieRecommenderDesc: {
      de: "KI-gestützte Filmempfehlungsplattform mit stimmungsbasierter Suche, personalisierten Vorschlägen und Firebase-Authentifizierung.",
      en: "AI-powered movie recommendation platform with mood-based search, personalized suggestions, and Firebase authentication.",
      by: "KI-gstützte Filmempfehlungsplattform mid stimmungsbasierter Suach, personalisierten Vorschlägen und Firebase-Authentifizierung.",
    },
    frontendToolkitDesc: {
      de: "Datenschutzfreundliche Sammlung von über 21 Entwickler-Tools inkl. JSON-Formatter, UUID-Generator, Base64-Encoder – alles clientseitig.",
      en: "Privacy-first collection of 21+ developer utilities including JSON formatter, UUID generator, Base64 encoder – all client-side.",
      by: "Datenschutzfreundliche Sammlung vo über 21 Entwickla-Tools inkl. JSON-Formatter, UUID-Generator, Base64-Encoder – ois clientseitig.",
    },
  };

  const projectRoles: Record<string, Record<string, string>> = {
    fullStackDev: {
      de: "Full-Stack Entwicklung",
      en: "Full-Stack Development",
      by: "Full-Stack Entwicklung",
    },
    fullStackDevDesign: {
      de: "Full-Stack Entwicklung & Design",
      en: "Full-Stack Development & Design",
      by: "Full-Stack Entwicklung & Design",
    },
  };

  const projectFeatures: Record<string, Record<string, string[]>> = {
    movieRecommenderFeatures: {
      de: [
        "KI-gestützte Filmempfehlungen mit OpenAI API",
        "Stimmungsbasierte Suche mit 8 verschiedenen emotionalen Zuständen",
        "Firebase-Authentifizierung für Benutzerverwaltung",
        "Favoritenverwaltung mit Firestore-Datenbank",
        "Mehrsprachige Unterstützung (Englisch & Deutsch)",
        "Dark/Light Theme mit persistenter Speicherung",
        "Responsives Design für alle Geräte",
        "TMDB API-Integration für Filmdaten",
      ],
      en: [
        "AI-powered movie recommendations using OpenAI API",
        "Mood-based search with 8 different emotional states",
        "Firebase Authentication for user management",
        "Favorites management with Firestore database",
        "Multi-language support (English & German)",
        "Dark/Light theme with persistent storage",
        "Responsive design for all devices",
        "TMDB API integration for movie data",
      ],
      by: [
        "KI-gstützte Filmempfehlungen mid OpenAI API",
        "Stimmungsbasierte Suach mid 8 vaschiedenen emotionalen Zustände",
        "Firebase-Authentifizierung fia d'Benutzavawoidung",
        "Favoritenvawoidung mid Firestore-Datenbank",
        "Meahsprochige Unterstützung (Englisch & Deitsch)",
        "Dark/Light Theme mid persistenta Speicherung",
        "Responsives Design fia oi Geräte",
        "TMDB API-Integration fia Filmdatn",
      ],
    },
    frontendToolkitFeatures: {
      de: [
        "JSON Formatter - JSON validieren, verschönern und formatieren mit Syntax-Hervorhebung",
        "UUID Generator - Eindeutige Kennungen mit Unterstützung für v1, v4 und v7 erstellen",
        "Base64 Encoder/Decoder - Base64-Strings mit MIME-Unterstützung kodieren und dekodieren",
        "Timestamp Converter - Zwischen Unix-Timestamps und lesbaren Daten konvertieren",
        "QR Code Generator - Anpassbare QR-Codes für Text oder URLs erstellen",
        "Text Diff Checker - Texte mit zeilenweiser Differenzvisualisierung vergleichen",
        "Hash Generator - MD5-, SHA-1-, SHA-256- und SHA-512-Hashes generieren",
        "URL Encoder/Decoder - URL-Parameter sicher kodieren und dekodieren",
        "Color Converter - Zwischen HEX-, RGB-, HSL-Farbformaten konvertieren",
        "Lorem Ipsum Generator - Platzhaltertext für Designs generieren",
        "Markdown Preview - Live-Vorschau von Markdown mit Syntax-Hervorhebung",
        "CSS Minifier - CSS-Code komprimieren, um Dateigröße zu reduzieren",
        "JavaScript Minifier - JavaScript-Code für Produktion minimieren",
        "Password Generator - Sichere Passwörter mit benutzerdefinierten Optionen erstellen",
        "Image Compressor - Bildgrößen reduzieren bei gleichbleibender Qualität",
        "CSS Unit Converter - Zwischen px, rem, em und anderen CSS-Einheiten konvertieren",
        "Regex Tester - Reguläre Ausdrücke mit Live-Matching testen und debuggen",
        "JWT Decoder - JSON Web Tokens dekodieren und inspizieren",
        "HTML Entity Encoder - Sonderzeichen in HTML-Entitäten umwandeln",
        "Case Converter - Text zwischen verschiedenen Schreibweisen transformieren",
      ],
      en: [
        "JSON Formatter - Validate, beautify, and format JSON with syntax highlighting",
        "UUID Generator - Create unique identifiers with support for v1, v4, and v7",
        "Base64 Encoder/Decoder - Encode and decode Base64 strings with MIME support",
        "Timestamp Converter - Convert between Unix timestamps and human-readable dates",
        "QR Code Generator - Create customizable QR codes for any text or URL",
        "Text Diff Checker - Compare text with line-by-line difference visualization",
        "Hash Generator - Generate MD5, SHA-1, SHA-256, and SHA-512 hashes",
        "URL Encoder/Decoder - Encode and decode URL parameters safely",
        "Color Converter - Convert between HEX, RGB, HSL color formats",
        "Lorem Ipsum Generator - Generate placeholder text for designs",
        "Markdown Preview - Live preview Markdown with syntax highlighting",
        "CSS Minifier - Compress CSS code to reduce file size",
        "JavaScript Minifier - Minify JavaScript code for production",
        "Password Generator - Create secure passwords with custom options",
        "Image Compressor - Reduce image file sizes while maintaining quality",
        "CSS Unit Converter - Convert between px, rem, em, and other CSS units",
        "Regex Tester - Test and debug regular expressions with live matching",
        "JWT Decoder - Decode and inspect JSON Web Tokens",
        "HTML Entity Encoder - Convert special characters to HTML entities",
        "Case Converter - Transform text between different case styles",
      ],
      by: [
        "JSON Formatter - JSON validieren, verschönern und formatieren mid Syntax-Hervorhebung",
        "UUID Generator - Eindeutige Kennungen mid Unterstützung fia v1, v4 und v7 erstellen",
        "Base64 Encoder/Decoder - Base64-Strings mid MIME-Unterstützung kodieren und dekodieren",
        "Timestamp Converter - Zwischen Unix-Timestamps und lesbaren Datn konvertieren",
        "QR Code Generator - Opassbare QR-Codes fia Text oder URLs erstellen",
        "Text Diff Checker - Texte mid zeilenweiser Differenzvisualisierung vagleichen",
        "Hash Generator - MD5-, SHA-1-, SHA-256- und SHA-512-Hashes generieren",
        "URL Encoder/Decoder - URL-Parameter sicha kodieren und dekodieren",
        "Color Converter - Zwischen HEX-, RGB-, HSL-Forbformaten konvertieren",
        "Lorem Ipsum Generator - Platzhaltatext fia Designs generieren",
        "Markdown Preview - Live-Vorschau vo Markdown mid Syntax-Hervorhebung",
        "CSS Minifier - CSS-Code komprimieren, um Dateigröße z'reduzieren",
        "JavaScript Minifier - JavaScript-Code fia Produktion minimieren",
        "Password Generator - Sichere Passwörter mid benutzerdefinierten Optionen erstellen",
        "Image Compressor - Büdgräßn reduzieren bei gleichbleibender Qualität",
        "CSS Unit Converter - Zwischen px, rem, em und anderen CSS-Einheiten konvertieren",
        "Regex Tester - Reguläre Ausdrücke mid Live-Matching testen und debuggen",
        "JWT Decoder - JSON Web Tokens dekodieren und inspizieren",
        "HTML Entity Encoder - Sonderzeichen in HTML-Entitäten umwandeln",
        "Case Converter - Text zwischen vaschiedenen Schreibweisen transformieren",
      ],
    },
  };

  const projectTechnicalDetails: Record<string, Record<string, string[]>> = {
    movieRecommenderTech: {
      de: [
        "Entwickelt mit React 19 und TypeScript für Typsicherheit",
        "Vite für schnelle Entwicklung und optimierte Builds",
        "Tailwind CSS mit Flowbite-Komponenten für UI",
        "Express Server für OpenAI API-Integration",
        "Firebase-Services für Authentifizierung und Datenspeicherung",
        "Framer Motion für flüssige Animationen",
        "Umfassende Tests mit Vitest",
        "Vercel-Deployment mit Serverless-Funktionen",
      ],
      en: [
        "Built with React 19 and TypeScript for type safety",
        "Vite for fast development and optimized builds",
        "Tailwind CSS with Flowbite components for UI",
        "Express server for OpenAI API integration",
        "Firebase services for auth and data storage",
        "Framer Motion for smooth animations",
        "Comprehensive testing with Vitest",
        "Vercel deployment with serverless functions",
      ],
      by: [
        "Entwickelt mid React 19 und TypeScript fia Typsicherheit",
        "Vite fia schnelle Entwicklung und optimierte Builds",
        "Tailwind CSS mid Flowbite-Komponenten fürs UI",
        "Express Server fia OpenAI API-Integration",
        "Firebase-Services fia Authentifizierung und Datnspeicherung",
        "Framer Motion fia flüssige Animationen",
        "Umfassende Tests mid Vitest",
        "Vercel-Deployment mid Serverless-Funktionen",
      ],
    },
    frontendToolkitTech: {
      de: [
        "Next.js 15 App Router für optimale Performance",
        "React 19 mit TypeScript für typsichere Entwicklung",
        "Tailwind CSS 4 mit benutzerdefinierten CSS-Variablen",
        "SEO-optimiert mit strukturierten Daten und Metadaten",
        "Dark Mode mit localStorage-Persistenz",
        "Vollständig responsiv und mobilfreundlich",
        "Kein Backend - alle Tools laufen im Browser",
        "WCAG AA-konform für Barrierefreiheit",
      ],
      en: [
        "Next.js 15 App Router for optimal performance",
        "React 19 with TypeScript for type-safe development",
        "Tailwind CSS 4 with custom CSS variables",
        "SEO optimized with structured data and metadata",
        "Dark mode with localStorage persistence",
        "Fully responsive and mobile-friendly",
        "Zero backend - all tools run in browser",
        "WCAG AA compliant for accessibility",
      ],
      by: [
        "Next.js 15 App Router fia optimale Performance",
        "React 19 mid TypeScript fia typsichere Entwicklung",
        "Tailwind CSS 4 mid benutzerdefinierten CSS-Variablen",
        "SEO-optimiert mid strukturierten Datn und Metadatn",
        "Dark Mode mid localStorage-Persistenz",
        "Vollständig responsiv und mobilfreundlich",
        "Koa Backend - oi Tools laufen im Browser",
        "WCAG AA-konform fia Barrierefreiheit",
      ],
    },
  };

  const title = projectTitles[project.titleKey]?.[locale] || project.titleKey;
  const description =
    projectDescriptions[project.descriptionKey]?.[locale] ||
    project.descriptionKey;
  const role = projectRoles[project.roleKey]?.[locale] || project.roleKey;
  const features = projectFeatures[project.featuresKey]?.[locale] || [];
  const technicalDetails =
    projectTechnicalDetails[project.technicalDetailsKey]?.[locale] || [];

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950 pt-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-8 py-16">
        {/* Back Button */}
        <Link
          href={`/${locale}#projects`}
          className="inline-flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-purple-600 dark:hover:text-purple-400 transition-colors mb-8 group"
        >
          <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          {t.backToProjects}
        </Link>

        {/* Header */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-2 h-12 bg-gradient-to-b from-purple-500 to-blue-500 rounded-full" />
            <h1 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-blue-600 to-pink-600 dark:from-purple-400 dark:via-blue-400 dark:to-pink-400">
              {title}
            </h1>
          </div>
          <p className="text-xl text-gray-700 dark:text-gray-300 leading-relaxed max-w-3xl">
            {description}
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-4 mt-8">
            <a
              href={project.link}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white rounded-xl font-medium transition-all hover:scale-105 shadow-lg shadow-purple-500/25"
            >
              <ExternalLink className="w-5 h-5" />
              {t.liveDemo}
            </a>
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 px-6 py-3 bg-gray-200 dark:bg-gray-800 hover:bg-gray-300 dark:hover:bg-gray-700 text-gray-900 dark:text-white rounded-xl font-medium transition-all hover:scale-105"
            >
              <GitBranch className="w-5 h-5" />
              {t.viewCode}
            </a>
          </div>
        </div>

        {/* Project Info Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <div className="bg-gradient-to-br from-gray-100 to-gray-50 dark:from-gray-900 dark:to-gray-800 border border-gray-200 dark:border-gray-800 rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-2">
              <Calendar className="w-5 h-5 text-purple-600 dark:text-purple-400" />
              <h3 className="font-semibold text-gray-700 dark:text-gray-300">
                {t.year}
              </h3>
            </div>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">
              {project.year}
            </p>
          </div>
          <div className="bg-gradient-to-br from-gray-100 to-gray-50 dark:from-gray-900 dark:to-gray-800 border border-gray-200 dark:border-gray-800 rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-2">
              <Code2 className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              <h3 className="font-semibold text-gray-700 dark:text-gray-300">
                {t.role}
              </h3>
            </div>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">
              {role}
            </p>
          </div>
          <div className="bg-gradient-to-br from-gray-100 to-gray-50 dark:from-gray-900 dark:to-gray-800 border border-gray-200 dark:border-gray-800 rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-2">
              <Sparkles className="w-5 h-5 text-pink-600 dark:text-pink-400" />
              <h3 className="font-semibold text-gray-700 dark:text-gray-300">
                {t.technologies}
              </h3>
            </div>
            <div className="flex flex-wrap gap-2 mt-3">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 text-sm bg-purple-100 dark:bg-purple-500/10 text-purple-700 dark:text-purple-300 rounded-full border border-purple-200 dark:border-purple-500/20"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-200 dark:border-gray-800 mb-12" />

        {/* Project Images Section */}
        <ProjectImages
          images={project.images}
          title={title}
          sectionTitle={t.projectImages}
        />

        {/* Features */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
            {t.keyFeatures}
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            {features.map((feature, index) => (
              <div
                key={index}
                className="flex items-start gap-3 bg-gradient-to-br from-gray-100 to-gray-50 dark:from-gray-900 dark:to-gray-800 border border-gray-200 dark:border-gray-800 rounded-xl p-4 hover:border-purple-400 dark:hover:border-purple-500/50 transition-colors"
              >
                <div className="w-6 h-6 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-white text-xs font-bold">
                    {index + 1}
                  </span>
                </div>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                  {feature}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Technical Implementation */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
            {t.technicalImplementation}
          </h2>
          <div className="bg-gradient-to-br from-gray-100 to-gray-50 dark:from-gray-900 dark:to-gray-800 border border-gray-200 dark:border-gray-800 rounded-2xl p-8">
            <ul className="space-y-4">
              {technicalDetails.map((detail, index) => (
                <li key={index} className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-blue-500 dark:bg-blue-400 mt-2 flex-shrink-0" />
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                    {detail}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Bottom CTA */}
        <div className="bg-gradient-to-r from-purple-100 via-blue-100 to-pink-100 dark:from-purple-900/20 dark:via-blue-900/20 dark:to-pink-900/20 border border-purple-200 dark:border-purple-500/30 rounded-2xl p-8 text-center">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Interested in this project?
          </h3>
          <p className="text-gray-700 dark:text-gray-400 mb-6">
            Check out the live demo or explore the source code
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href={project.link}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white rounded-xl font-medium transition-all hover:scale-105"
            >
              <ExternalLink className="w-5 h-5" />
              Visit Live Site
            </a>
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 px-6 py-3 bg-gray-200 dark:bg-gray-800 hover:bg-gray-300 dark:hover:bg-gray-700 text-gray-900 dark:text-white rounded-xl font-medium transition-all hover:scale-105"
            >
              <GitBranch className="w-5 h-5" />
              View on GitHub
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}
