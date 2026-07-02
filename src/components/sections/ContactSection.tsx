"use client";

import { Mail } from "lucide-react";
import { ProtectedEmail } from "@/components/ProtectedEmail";

interface ContactSectionProps {
  t: {
    page: {
      contactHeading: string;
      contact: {
        available: string;
        email_subject: string;
        email_cta: string;
      };
    };
  };
}

export function ContactSection({ t }: ContactSectionProps) {
  return (
    <section id="contact" className="mb-16 sm:mb-20">
      <div className="max-w-5xl mx-auto px-6 sm:px-10">
        <div className="relative bg-gradient-to-br from-purple-100 to-blue-100 dark:from-purple-600/10 dark:to-blue-600/10 border border-gray-200 dark:border-gray-800 rounded-2xl sm:rounded-3xl p-6 sm:p-8 lg:p-12 overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-purple-400/20 dark:bg-purple-600/20 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-400/20 dark:bg-blue-600/20 rounded-full blur-3xl" />

          <div className="relative text-center">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-3 sm:mb-4 text-gray-900 dark:text-white">
              {t.page.contactHeading}
            </h2>
            <p className="text-base sm:text-lg lg:text-xl text-gray-600 dark:text-gray-400 mb-6 sm:mb-8 max-w-2xl mx-auto">
              {t.page.contact.available}
            </p>

            <ProtectedEmail
              className="inline-flex items-center gap-2 px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full font-semibold text-sm sm:text-base text-white shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 transition-all duration-300 hover:scale-105"
              subject={t.page.contact.email_subject}
            >
              <Mail className="w-4 h-4 sm:w-5 sm:h-5" />
              {t.page.contact.email_cta}
            </ProtectedEmail>
          </div>
        </div>
      </div>
    </section>
  );
}
