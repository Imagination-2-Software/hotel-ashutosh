import React from "react";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  light?: boolean;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  light = false,
}: SectionHeadingProps) {
  const alignment = align === "center" ? "text-center mx-auto" : "text-left";

  return (
    <div className={`max-w-2xl ${alignment} mb-12 md:mb-16`}>
      <p
        className={`text-xs font-semibold uppercase tracking-[0.25em] mb-3 ${
          light ? "text-gold" : "text-gold"
        }`}
      >
        {eyebrow}
      </p>
      <h2
        className={`font-serif text-3xl sm:text-4xl md:text-5xl font-medium leading-tight mb-4 ${
          light ? "text-ivory" : "text-wood-dark"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`text-base leading-relaxed ${
            light ? "text-ivory/80" : "text-wood-medium"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
