"use client";

import { useState } from "react";
import Image from "next/image";
import { ZoomIn } from "lucide-react";
import ImageLightbox from "./ImageLightbox";
import { useLocaleContext } from "../app/[locale]/LocaleContext";

interface ProjectImagesProps {
  images: string[];
  title: string;
  sectionTitle: string;
}

export default function ProjectImages({
  images,
  title,
  sectionTitle,
}: ProjectImagesProps) {
  const { t } = useLocaleContext();
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const openLightbox = (index: number) => {
    setSelectedIndex(index);
    setLightboxOpen(true);
  };

  return (
    <>
      <section className="mb-12">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
          {sectionTitle}
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          {images.map((image, index) => (
            <button
              key={index}
              type="button"
              onClick={() => openLightbox(index)}
              aria-label={`${t.page.lightbox.openImage} ${index + 1}`}
              className="relative bg-gradient-to-br from-gray-100 to-gray-50 dark:from-gray-800 dark:to-gray-900 rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-800 group hover:border-purple-400 dark:hover:border-purple-500/50 transition-all cursor-zoom-in"
            >
              <div className="relative w-full">
                <Image
                  src={image}
                  alt={`${title} screenshot ${index + 1}`}
                  width={800}
                  height={600}
                  sizes="(max-width: 900px) 100vw, 50vw"
                  loading={index === 0 ? "eager" : "lazy"}
                  priority={index === 0}
                  className="w-full h-auto object-contain group-hover:scale-[1.02] transition-transform duration-300"
                />
              </div>
              {/* Zoom overlay */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                <div className="opacity-0 group-hover:opacity-100 transition-opacity bg-white/10 backdrop-blur-sm rounded-full p-3">
                  <ZoomIn className="w-6 h-6 text-white" />
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {lightboxOpen && (
        <ImageLightbox
          images={images}
          currentIndex={selectedIndex}
          onClose={() => setLightboxOpen(false)}
          title={title}
        />
      )}
    </>
  );
}
