import Image from "next/image";
import Link from "next/link";
import { HOTEL_IMAGES } from "@/data/images";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface GallerySectionProps {
  mode?: "home" | "full";
}

export function GallerySection({ mode = "full" }: GallerySectionProps) {
  const [featured, ...stacked] = HOTEL_IMAGES.homepageGallery;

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
                  <Image
                    src={item.src}
                    alt={item.alt}
                    width={1200}
                    height={900}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="w-full h-auto block transition-transform duration-500 group-hover:scale-105"
                  />
                )}
                {!isVideo && (
                  <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-wood-dark/85 to-transparent p-4">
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
    </section>
  );
}
