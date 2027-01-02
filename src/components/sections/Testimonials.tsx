"use client";

import { useEffect, useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import { ChevronLeft, ChevronRight, Pause, Play, Quote } from "lucide-react";
import "swiper/css";
import "swiper/css/pagination";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface PublicTestimonial {
  id: string;
  guest_name: string;
  review_text: string;
  isSample?: boolean;
}

const SAMPLE_REVIEWS: PublicTestimonial[] = [
  {
    id: "sample-1",
    guest_name: "Rahul Sharma",
    review_text:
      "The room was clean and comfortable. The staff was very helpful.",
    isSample: true,
  },
  {
    id: "sample-2",
    guest_name: "Priya Verma",
    review_text:
      "Had a nice stay with my family. Everything was neat and clean.",
    isSample: true,
  },
  {
    id: "sample-3",
    guest_name: "Amit Gupta",
    review_text: "Good hotel, comfortable rooms and friendly staff.",
    isSample: true,
  },
  {
    id: "sample-4",
    guest_name: "Neha Singh",
    review_text:
      "Really liked the room interiors and peaceful atmosphere.",
    isSample: true,
  },
  {
    id: "sample-5",
    guest_name: "Rohit Mishra",
    review_text:
      "Nice experience. Room service was good and staff was polite.",
    isSample: true,
  },
  {
    id: "sample-6",
    guest_name: "Anjali Patel",
    review_text:
      "We enjoyed our stay. The room was clean and comfortable.",
    isSample: true,
  },
  {
    id: "sample-7",
    guest_name: "Vivek Pandey",
    review_text: "Good service and nice rooms. Would love to visit again.",
    isSample: true,
  },
  {
    id: "sample-8",
    guest_name: "Pooja Joshi",
    review_text:
      "Very nice hotel with beautiful interiors and helpful staff.",
    isSample: true,
  },
];

export function Testimonials() {
  const [reviews, setReviews] = useState<PublicTestimonial[]>(SAMPLE_REVIEWS);
  const [isPaused, setIsPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() => {
    if (typeof window !== "undefined") {
      return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    }
    return false;
  });
  const swiperRef = useRef<SwiperType | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = (e: MediaQueryListEvent) =>
      setPrefersReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    fetch("/api/testimonials")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (
          Array.isArray(data?.testimonials) &&
          data.testimonials.length > 0
        ) {
          setReviews(data.testimonials);
        }
      })
      .catch(() => {});
  }, []);

  const toggleAutoplay = () => {
    const swiper = swiperRef.current;
    if (!swiper?.autoplay) return;
    if (isPaused) {
      swiper.autoplay.start();
      setIsPaused(false);
    } else {
      swiper.autoplay.stop();
      setIsPaused(true);
    }
  };

  return (
    <section
      id="testimonials"
      className="py-20 md:py-28 bg-beige border-t border-sand"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Guest Reflections"
          title="Words from Our Guests"
          description="Honest reflections from travelers who stayed with us at Hotel Aashutosh."
        />

        {reviews.length > 0 && (
          <div
            className="relative"
            onMouseEnter={() => swiperRef.current?.autoplay?.stop()}
            onMouseLeave={() => {
              if (!isPaused && !prefersReducedMotion) {
                swiperRef.current?.autoplay?.start();
              }
            }}
            onFocusCapture={() => swiperRef.current?.autoplay?.stop()}
            onBlurCapture={() => {
              if (!isPaused && !prefersReducedMotion) {
                swiperRef.current?.autoplay?.start();
              }
            }}
          >
            <Swiper
              modules={[Autoplay, Navigation, Pagination]}
              onSwiper={(swiper) => {
                swiperRef.current = swiper;
              }}
              spaceBetween={24}
              slidesPerView={1}
              breakpoints={{
                640: { slidesPerView: 2 },
                1024: { slidesPerView: 3 },
              }}
              loop={reviews.length >= 4}
              autoplay={
                prefersReducedMotion
                  ? false
                  : {
                      delay: 4000,
                      disableOnInteraction: false,
                      pauseOnMouseEnter: true,
                    }
              }
              navigation={{
                prevEl: ".testimonial-prev",
                nextEl: ".testimonial-next",
              }}
              pagination={{
                el: ".testimonial-pagination",
                clickable: true,
              }}
              className="!pb-2"
            >
              {reviews.map((review) => (
                <SwiperSlide key={review.id} className="!h-auto">
                  <article className="h-full bg-surface border border-sand p-7 flex flex-col justify-between space-y-6">
                    <div className="space-y-4">
                      <Quote className="w-6 h-6 text-gold/60" />
                      <p className="text-sm sm:text-base text-wood-dark leading-relaxed">
                        &ldquo;{review.review_text}&rdquo;
                      </p>
                    </div>
                    <div className="pt-4 border-t border-sand flex items-center justify-between gap-2">
                      <p className="text-xs uppercase tracking-[0.2em] font-semibold text-gold">
                        {review.guest_name}
                      </p>
                      {review.isSample && (
                        <span className="text-[10px] uppercase tracking-widest text-wood-medium">
                          Sample Review
                        </span>
                      )}
                    </div>
                  </article>
                </SwiperSlide>
              ))}
            </Swiper>

            {/* Controls: Prev/Next, Pagination Dots, Pause/Play */}
            <div className="mt-8 flex items-center justify-center gap-4">
              <button
                type="button"
                aria-label="Previous review"
                className="testimonial-prev p-2 border border-sand bg-surface text-wood-dark hover:border-gold hover:text-gold transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <div className="testimonial-pagination !w-auto flex items-center gap-2" />

              <button
                type="button"
                aria-label="Next review"
                className="testimonial-next p-2 border border-sand bg-surface text-wood-dark hover:border-gold hover:text-gold transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>

              {!prefersReducedMotion && (
                <button
                  type="button"
                  onClick={toggleAutoplay}
                  aria-label={isPaused ? "Play slider" : "Pause slider"}
                  className="p-2 border border-sand bg-surface text-wood-dark hover:border-gold hover:text-gold transition-colors cursor-pointer"
                >
                  {isPaused ? (
                    <Play className="w-4 h-4" />
                  ) : (
                    <Pause className="w-4 h-4" />
                  )}
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
