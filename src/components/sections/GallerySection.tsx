"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ChevronLeft,
  ChevronRight,
  Play,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { HOTEL_IMAGES } from "@/data/images";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface GallerySectionProps {
  mode?: "home" | "full";
  sectionClassName?: string;
}

export function GallerySection({
  mode = "full",
  sectionClassName = "py-20 md:py-28 bg-ivory",
}: GallerySectionProps) {
  const [featured, ...stacked] = HOTEL_IMAGES.homepageGallery;

  const galleryItems = HOTEL_IMAGES.gallery;
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [zoomed, setZoomed] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const isVideoItem = (src: string) =>
    src.includes("/video/upload/") || src.endsWith(".mp4");

  const closeLightbox = useCallback(() => {
    videoRef.current?.pause();
    setLightboxIndex(null);
    setZoomed(false);
    setVideoError(false);
  }, []);

  const goPrev = useCallback(() => {
    videoRef.current?.pause();
    setZoomed(false);
    setVideoError(false);
    setLightboxIndex((prev) =>
      prev === null ? null : prev === 0 ? galleryItems.length - 1 : prev - 1
    );
  }, [galleryItems.length]);

  const goNext = useCallback(() => {
    videoRef.current?.pause();
    setZoomed(false);
    setVideoError(false);
    setLightboxIndex((prev) =>
      prev === null ? null : prev === galleryItems.length - 1 ? 0 : prev + 1
    );
  }, [galleryItems.length]);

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

  const activeItem =
    lightboxIndex !== null ? galleryItems[lightboxIndex] : null;
  const activeIsVideo = activeItem ? isVideoItem(activeItem.src) : false;

  return (
    <section id="gallery" className={sectionClassName}>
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
          {galleryItems.map((item, idx) => {
            const isVideo = isVideoItem(item.src);
            return (
              <figure
                key={item.id}
                className="group relative break-inside-avoid overflow-hidden border border-sand bg-beige"
              >
                <button
                  type="button"
                  onClick={() => {
                    setZoomed(false);
                    setVideoError(false);
                    setLightboxIndex(idx);
                  }}
                  aria-label={`Open ${item.label} in fullscreen`}
                  className="relative block w-full text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                >
                  {isVideo ? (
                    <>
                      <video
                        src={item.src}
                        muted
                        playsInline
                        preload="metadata"
                        className="w-full h-auto block pointer-events-none"
                      />
                      <span className="pointer-events-none absolute inset-0 flex items-center justify-center bg-wood-dark/20 group-hover:bg-wood-dark/35 transition-colors">
                        <span className="p-3.5 rounded-full bg-wood-dark/75 text-ivory group-hover:bg-gold transition-colors">
                          <Play className="w-6 h-6 fill-current" />
                        </span>
                      </span>
                    </>
                  ) : (
                    <Image
                      src={item.src}
                      alt={item.alt}
                      width={1200}
                      height={900}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="w-full h-auto block transition-transform duration-500 group-hover:scale-105"
                    />
                  )}
                </button>
                <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 bg-linear-to-t from-wood-dark/85 to-transparent p-4">
                  <span className="text-xs uppercase tracking-[0.2em] text-ivory font-medium">
                    {item.label}
                  </span>
                </figcaption>
              </figure>
            );
          })}
          </div>
        )}
      </div>

      {/* Fullscreen Lightbox */}
      {activeItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Gallery media preview"
          className="fixed inset-0 z-50 bg-wood-dark/95 flex items-center justify-center p-4 transition-opacity duration-200"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
            <span className="text-xs uppercase tracking-[0.2em] text-ivory/90 bg-wood-dark/60 px-3 py-1.5">
              {lightboxIndex + 1} / {galleryItems.length}
            </span>
            <div className="flex items-center gap-2">
              {!activeIsVideo && (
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
              )}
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
            aria-label="Previous media"
            className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-10 p-3 bg-surface/10 text-ivory hover:bg-gold transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {activeIsVideo ? (
            <div className="relative w-full max-w-5xl flex items-center justify-center">
              {videoError ? (
                <p className="text-sm text-ivory/80 bg-wood-dark/70 border border-sand/30 px-6 py-4">
                  Unable to load this video right now. Please try again later.
                </p>
              ) : (
                <video
                  key={activeItem.id}
                  ref={videoRef}
                  src={activeItem.src}
                  controls
                  autoPlay
                  playsInline
                  onError={() => setVideoError(true)}
                  className="max-w-full max-h-[80vh] w-auto h-auto mx-auto"
                />
              )}
            </div>
          ) : (
            <div
              className={`relative w-full max-w-5xl h-[80vh] transition-transform duration-300 ${
                zoomed ? "scale-150 cursor-zoom-out" : "scale-100 cursor-zoom-in"
              }`}
              onClick={() => setZoomed((z) => !z)}
            >
              <Image
                src={activeItem.src}
                alt={activeItem.alt}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </div>
          )}

          <button
            type="button"
            onClick={goNext}
            aria-label="Next media"
            className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-10 p-3 bg-surface/10 text-ivory hover:bg-gold transition-colors cursor-pointer"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      )}
    </section>
  );
}
