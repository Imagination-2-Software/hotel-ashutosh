"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { HOTEL_IMAGES } from "@/data/images";

gsap.registerPlugin(ScrollTrigger);

export function CinematicStorytelling() {
  const sectionRef = useRef<HTMLElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const [activeScene, setActiveScene] = useState(0);

  const scenes = HOTEL_IMAGES.storytelling;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
        () => {
          const sceneEls = gsap.utils.toArray<HTMLElement>(".story-scene");
          if (sceneEls.length < 2) return;

          // Ensure first scene is visible, subsequent scenes start clipped off to the right
          gsap.set(sceneEls.slice(1), {
            clipPath: "inset(0% 0% 0% 100%)",
          });

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top top",
              end: `+=${scenes.length * 100}%`,
              pin: true,
              scrub: 1,
              anticipatePin: 1,
              onUpdate: (self) => {
                const idx = Math.min(
                  scenes.length - 1,
                  Math.floor(self.progress * scenes.length)
                );
                setActiveScene(idx);
                if (progressRef.current) {
                  progressRef.current.style.transform = `scaleX(${self.progress})`;
                }
              },
            },
          });

          scenes.forEach((_, i) => {
            const current = sceneEls[i];
            const currentBg = current.querySelector(".story-bg");

            // Slow zoom on current background
            if (currentBg) {
              tl.fromTo(
                currentBg,
                { scale: 1.08 },
                { scale: 1.0, duration: 1, ease: "none" },
                i
              );
            }

            if (i < scenes.length - 1) {
              const next = sceneEls[i + 1];
              const nextText = next.querySelectorAll(".story-text");

              // Horizontal clip-path reveal for next scene
              tl.to(
                next,
                {
                  clipPath: "inset(0% 0% 0% 0%)",
                  duration: 1,
                  ease: "power2.inOut",
                },
                i + 0.5
              );

              // Staggered text entrance for next scene
              if (nextText.length) {
                tl.from(
                  nextText,
                  {
                    y: 28,
                    opacity: 0,
                    duration: 0.6,
                    stagger: 0.08,
                    ease: "power2.out",
                  },
                  i + 0.75
                );
              }
            }
          });
        }
      );

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      aria-label="Cinematic Varanasi Storytelling"
      className="relative bg-wood-dark text-ivory overflow-hidden"
    >
      {/* Desktop: Full-screen pinned container; Mobile: Vertical stack */}
      <div className="relative md:h-screen w-full">
        {scenes.map((scene, index) => (
          <article
            key={scene.id}
            className={`story-scene relative h-[75vh] md:h-full w-full md:absolute md:inset-0 overflow-hidden ${
              index === 0 ? "z-10" : "z-20"
            }`}
            style={{ zIndex: 10 + index }}
          >
            <div className="story-bg absolute inset-0 will-change-transform">
              <Image
                src={scene.src}
                alt={scene.alt}
                fill
                sizes="100vw"
                className="object-cover object-center"
                priority={index === 0}
              />
            </div>

            <div
              className="absolute inset-0 bg-gradient-to-t from-wood-dark/90 via-wood-dark/45 to-wood-dark/30"
              aria-hidden="true"
            />

            <div className="relative z-10 h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-end pb-16 md:pb-24">
              <div className="max-w-3xl space-y-4">
                <p className="story-text text-xs sm:text-sm uppercase tracking-[0.3em] text-gold font-semibold">
                  {scene.number} &mdash; {scene.eyebrow}
                </p>
                <h2 className="story-text font-serif text-3xl sm:text-5xl lg:text-6xl font-medium text-ivory leading-[1.1]">
                  {scene.title}
                </h2>
                <p className="story-text text-sm sm:text-base text-ivory/85 max-w-xl leading-relaxed">
                  {scene.subtitle}
                </p>
              </div>
            </div>
          </article>
        ))}

        {/* Desktop Scene Indicator & Scroll Progress Bar */}
        <div className="hidden md:flex items-center justify-between absolute bottom-8 inset-x-0 z-50 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pointer-events-none">
          <span className="text-xs uppercase tracking-[0.25em] text-gold font-semibold">
            {String(activeScene + 1).padStart(2, "0")} /{" "}
            {String(scenes.length).padStart(2, "0")}
          </span>
          <div className="w-40 h-[2px] bg-ivory/20 overflow-hidden">
            <div
              ref={progressRef}
              className="h-full bg-gold origin-left scale-x-0"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
