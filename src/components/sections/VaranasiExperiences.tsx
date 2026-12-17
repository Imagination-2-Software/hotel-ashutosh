import Image from "next/image";
import { Compass } from "lucide-react";
import { EXPERIENCES_DATA } from "@/data/experiences";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function VaranasiExperiences() {
  return (
    <section
      id="experiences"
      className="py-20 md:py-28 bg-beige text-wood-dark"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Curated Kashi"
          title="Immerse in the Eternal City"
          description="Our concierge curates intimate, respectful journeys into Varanasi's sacred ghats, evening rituals, and living crafts."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {EXPERIENCES_DATA.map((exp) => (
            <article
              key={exp.id}
              className="border border-sand bg-surface flex flex-col overflow-hidden"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={exp.imageUrl}
                  alt={exp.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
              <div className="p-6 sm:p-8 space-y-3 flex-1 flex flex-col justify-between">
                <div className="space-y-3">
                  <p className="text-xs uppercase tracking-[0.2em] text-gold font-semibold">
                    {exp.subtitle}
                  </p>
                  <h3 className="font-serif text-2xl font-medium text-wood-dark">
                    {exp.title}
                  </h3>
                  <p className="text-sm text-wood-medium leading-relaxed">
                    {exp.description}
                  </p>
                </div>
                <div className="pt-4 border-t border-sand flex items-center gap-2 text-xs uppercase tracking-widest text-gold">
                  <Compass className="w-4 h-4 shrink-0" />
                  <span>{exp.durationPlaceholder}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
