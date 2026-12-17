import Image from "next/image";
import { HOTEL_IMAGES } from "@/data/images";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function GallerySection() {
  return (
    <section id="gallery" className="py-20 md:py-28 bg-ivory">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Visual Journey"
          title="Moments &amp; Spaces"
          description="A glimpse into the warm ivory, natural wood, and golden-hour atmosphere of Kashi. (Temporary stock imagery until property photography is added.)"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {HOTEL_IMAGES.gallery.map((photo) => (
            <figure
              key={photo.id}
              className="group relative aspect-[4/3] overflow-hidden border border-sand bg-beige"
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-wood-dark/85 to-transparent p-4">
                <span className="text-xs uppercase tracking-[0.2em] text-ivory font-medium">
                  {photo.label}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
