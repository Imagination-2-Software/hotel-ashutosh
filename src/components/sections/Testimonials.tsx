import { Quote } from "lucide-react";
import { TESTIMONIALS_DATA } from "@/data/experiences";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Testimonials() {
  return (
    <section id="testimonials" className="py-20 md:py-28 bg-beige">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Guest Reflections"
          title="Words from Our Guests"
          description="Editable placeholder testimonials ready to be replaced with verified guest reviews."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS_DATA.map((item) => (
            <article
              key={item.id}
              className="bg-surface border border-sand p-8 flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                <Quote className="w-8 h-8 text-gold/60" aria-hidden="true" />
                <p className="text-sm sm:text-base text-wood-medium leading-relaxed italic font-serif text-lg">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>
              <div className="pt-4 border-t border-sand space-y-1">
                <p className="font-serif text-lg font-medium text-wood-dark">
                  {item.guestName}
                </p>
                <p className="text-xs uppercase tracking-widest text-muted">
                  {item.originPlaceholder} &bull; {item.stayTypePlaceholder}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
