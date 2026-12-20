"use client";

import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { Quote, ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import Section from "@/components/ui/Section";

// Real comments from the PCI Shopper Feedback sheet, only from people who checked "OK to share".
// Add each one like this: { quote: "...", name: "First name", role: "Community Market Shopper" },
const testimonials: { quote: string; name: string; role: string }[] = [];

export default function TestimonialCarousel({ compact = false }: { compact?: boolean }) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isHovering, setIsHovering] = useState(false);

  const scrollTo = useCallback((index: number) => emblaApi?.scrollTo(index), [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setSelectedIndex(emblaApi.selectedScrollSnap());
    emblaApi.on("select", onSelect);
    onSelect();
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi || isHovering) return;
    const interval = setInterval(() => emblaApi.scrollNext(), 5000);
    return () => clearInterval(interval);
  }, [emblaApi, isHovering]);

  const content = (
    <>
      <h2
        className={`text-center font-heading font-semibold text-brand-purple ${
          compact ? "text-2xl" : "text-3xl sm:text-4xl"
        }`}
      >
        Voices from Our Community
      </h2>
      <div
        className={compact ? "mt-6" : "mt-10"}
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
      >
        {testimonials.length > 0 ? (
        <>
        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex">
            {testimonials.map((t) => (
              <div key={t.name} className={`min-w-0 flex-[0_0_100%] px-2 ${
                  compact ? "" : "sm:flex-[0_0_50%] lg:flex-[0_0_33.333%]"
                }`}>
                <div className="flex h-full flex-col rounded-2xl bg-brand-gray-light p-6 shadow-md">
                  <Quote className="h-7 w-7 text-brand-gold" aria-hidden="true" />
                  <p className="mt-3 flex-1 italic text-brand-charcoal">&ldquo;{t.quote}&rdquo;</p>
                  <hr className="my-4 border-brand-gray/20" />
                  <div className="flex items-center gap-3">
                    <div
                      className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-purple text-sm font-bold text-white"
                      aria-hidden="true"
                    >
                      {t.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-bold text-brand-charcoal">{t.name}</p>
                      <p className="text-sm text-brand-gray">{t.role}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6 flex items-center justify-center gap-4">
          <button
            onClick={() => emblaApi?.scrollPrev()}
            aria-label="Previous testimonial"
            className="rounded-full border border-brand-gray/30 p-2 hover:bg-brand-gray-light"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <div className="flex gap-2">
            {testimonials.map((t, index) => (
              <button
                key={t.name}
                onClick={() => scrollTo(index)}
                aria-label={`Go to testimonial ${index + 1}`}
                className={`h-2.5 w-2.5 rounded-full ${
                  index === selectedIndex ? "bg-brand-gold" : "bg-brand-gray/30"
                }`}
              />
            ))}
          </div>
          <button
            onClick={() => emblaApi?.scrollNext()}
            aria-label="Next testimonial"
            className="rounded-full border border-brand-gray/30 p-2 hover:bg-brand-gray-light"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        </>
        ) : (
          <p className="mx-auto max-w-2xl text-center text-brand-gray">
            Have you shopped at our Community Market, volunteered, or joined one of our programs? We would love
            to hear about your experience.
          </p>
        )}

        <div className="mt-6 text-center">
          <Link href="/feedback" className="font-semibold text-brand-purple hover:text-brand-gold">
            Share Your Story →
          </Link>
        </div>
      </div>
    </>
  );

  if (compact) return content;

  return <Section background="white">{content}</Section>;
}
