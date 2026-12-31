"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from "lucide-react";
import { HOTEL_IMAGES } from "@/data/images";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface GallerySectionProps {
  mode?: "home" | "full";
}

export function GallerySection({ mode = "full" }: GallerySectionProps) {
  const [featured, ...stacked] = HOTEL_IMAGES.homepageGallery;

  const galleryImages = HOTEL_IMAGES.gallery.filter(
    (item) => !item.src.endsWith(".mp4")
  );
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [zoomed, setZoomed] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
    setZoomed(false);
  }, []);

  const goPrev = useCallback(() => {
    setZoomed(false);
    setLightboxIndex((prev) =>
      prev === null ? null : prev === 0 ? galleryImages.length - 1 : prev - 1
    );
  }, [galleryImages.length]);

  const goNext = useCallback(() => {
    setZoomed(false);
    setLightboxIndex((prev) =>
      prev === null ? null : prev === galleryImages.length - 1 ? 0 : prev + 1
    );
  }, [galleryImages.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [lightboxIndex, closeLightbox, goPrev, goNext]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const diff = touchStartX.current - endX;
    if (Math.abs(diff) > 40) {
      if (diff > 0) goNext();
      else goPrev();
    }
    touchStartX.current = null;
  };

  const activePhoto =
    lightboxIndex !== null ? galleryImages[lightboxIndex] : null;

  return (
    <section id="gallery" className="py-20 md:py-28 bg-ivory">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Visual Journey"
          title="Moments &amp; Spaces"
          description="Thoughtfully designed spaces for a comfortable and memorable stay."
        />

        {mode === "home" ? (
          <>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {featured && (
                <figure className="group relative lg:col-span-7 aspect-4/3 lg:aspect-auto lg:min-h-[520px] overflow-hidden border border-sand bg-beige">
                  <Image
                    src={featured.src}
                    alt={featured.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  />
                  <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-wood-dark/85 to-transparent p-5">
                    <span className="text-xs uppercase tracking-[0.2em] text-ivory font-medium">
                      {featured.label}
                    </span>
                  </figcaption>
                </figure>
              )}

              <div className="lg:col-span-5 flex flex-col gap-6">
                {stacked.map((item) => (
                  <figure
                    key={item.id}
                    className="group relative aspect-16/10 flex-1 overflow-hidden border border-sand bg-beige"
                  >
                    <Image
                      src={item.src}
                      alt={item.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                    />
                    <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-wood-dark/85 to-transparent p-4">
                      <span className="text-xs uppercase tracking-[0.2em] text-ivory font-medium">
                        {item.label}
                      </span>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>

            <div className="mt-10 text-center">
              <Link
                href="/gallery"
                className="inline-block px-7 py-3.5 border border-gold text-wood-dark text-xs uppercase tracking-[0.22em] font-medium hover:bg-gold hover:text-white transition-colors"
              >
                Explore Full Gallery
              </Link>
            </div>
          </>
        ) : (
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {HOTEL_IMAGES.gallery.map((item) => {
            const isVideo = item.src.endsWith(".mp4");
            const imgIdx = isVideo
              ? -1
              : galleryImages.findIndex((g) => g.id === item.id);
            return (
              <figure
                key={item.id}
                className="group relative break-inside-avoid overflow-hidden border border-sand bg-beige"
              >
                {isVideo ? (
                  <video
                    src={item.src}
                    controls
                    playsInline
                    preload="metadata"
                    className="w-full h-auto block"
                  />
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setZoomed(false);
                      setLightboxIndex(imgIdx >= 0 ? imgIdx : 0);
                    }}
                    aria-label={`Open ${item.label} in fullscreen`}
                    className="block w-full text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                  >
                    <Image
                      src={item.src}
                      alt={item.alt}
                      width={1200}
                      height={900}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="w-full h-auto block transition-transform duration-500 group-hover:scale-105"
                    />
                  </button>
                )}
                {!isVideo && (
                  <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 bg-linear-to-t from-wood-dark/85 to-transparent p-4">
                    <span className="text-xs uppercase tracking-[0.2em] text-ivory font-medium">
                      {item.label}
                    </span>
                  </figcaption>
                )}
              </figure>
            );
          })}
          </div>
        )}
      </div>

      {/* Fullscreen Lightbox */}
      {activePhoto && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Gallery image preview"
          className="fixed inset-0 z-50 bg-wood-dark/95 flex items-center justify-center p-4 transition-opacity duration-200"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
            <span className="text-xs uppercase tracking-[0.2em] text-ivory/90 bg-wood-dark/60 px-3 py-1.5">
              {lightboxIndex + 1} / {galleryImages.length}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setZoomed((z) => !z)}
                aria-label={zoomed ? "Zoom out" : "Zoom in"}
                className="p-2.5 bg-surface/10 text-ivory hover:bg-gold transition-colors cursor-pointer"
              >
                {zoomed ? (
                  <ZoomOut className="w-5 h-5" />
                ) : (
                  <ZoomIn className="w-5 h-5" />
                )}
              </button>
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close lightbox"
                className="p-2.5 bg-surface/10 text-ivory hover:bg-gold transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous image"
            className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-10 p-3 bg-surface/10 text-ivory hover:bg-gold transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <div
            className={`relative w-full max-w-5xl h-[80vh] transition-transform duration-300 ${
              zoomed ? "scale-150 cursor-zoom-out" : "scale-100 cursor-zoom-in"
            }`}
            onClick={() => setZoomed((z) => !z)}
          >
            <Image
              src={activePhoto.src}
              alt={activePhoto.alt}
              fill
              sizes="100vw"
              className="object-contain"
            />
          </div>

          <button
            type="button"
            onClick={goNext}
            aria-label="Next image"
            className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-10 p-3 bg-surface/10 text-ivory hover:bg-gold transition-colors cursor-pointer"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      )}
    </section>
  );
}
