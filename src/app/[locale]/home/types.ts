import type { Translations } from "@/i18n";

export type HomePageTranslations = Translations["page"];

export type HomeProject = {
  slug?: string;
  title: string;
  kind: string;
  description: string;
  tags: string[];
  link: string;
  github: string;
};

export type CvFormErrors = {
  name?: string;
  email?: string;
};

export type ContactFormErrors = {
  name?: string;
  email?: string;
  message?: string;
  form?: string;
};
