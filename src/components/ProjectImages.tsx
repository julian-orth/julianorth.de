"use client";

import { useState } from "react";
import Image from "next/image";
import { ZoomIn } from "lucide-react";
import ImageLightbox from "./ImageLightbox";
import { useLocaleContext } from "@/app/[locale]/LocaleContext";
import styles from "./ProjectImages.module.css";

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
      <section className={styles.section}>
        <h2 className={styles.title}>{sectionTitle}</h2>
        <div className={styles.grid}>
          {images.map((image, index) => (
            <button
              key={image}
              type="button"
              onClick={() => openLightbox(index)}
              aria-label={`${t.lightbox.openImage} ${index + 1}`}
              className={styles.thumb}
            >
              <Image
                src={image}
                alt={`${title} screenshot ${index + 1}`}
                width={800}
                height={600}
                sizes="(max-width: 900px) 100vw, 50vw"
                loading={index === 0 ? "eager" : "lazy"}
                priority={index === 0}
                className={styles.image}
              />
              <span className={styles.zoom} aria-hidden="true">
                <ZoomIn size={18} />
              </span>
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
