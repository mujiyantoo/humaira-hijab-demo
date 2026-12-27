"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

const INTERVAL = 5000;

export default function HeroCarousel({ slides = [] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const timer = useRef(null);
  const total = slides.length;

  const go = useCallback(
    (next) => {
      if (total === 0) return;
      setIndex(((next % total) + total) % total);
    },
    [total]
  );

  useEffect(() => {
    if (total <= 1 || paused) return;
    timer.current = setInterval(() => {
      setIndex((i) => (i + 1) % total);
    }, INTERVAL);
    return () => clearInterval(timer.current);
  }, [total, paused]);

  if (total === 0) return null;

  return (
    <section
      className="relative w-full overflow-hidden bg-petal"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label="Sorotan Humaira Hijab"
    >
      <div className="relative h-[70vh] min-h-[420px] w-full sm:h-[76vh] lg:h-[82vh]">
        {slides.map((s, i) => (
          <div
            key={i}
            className={`absolute inset-0 transition-opacity duration-700 ${
              i === index ? "opacity-100" : "pointer-events-none opacity-0"
            }`}
            aria-hidden={i !== index}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} dari ${total}`}
          >
            <Link href={s.href} className="relative block h-full w-full bg-petal">
              {s.fit === "contain" && (
                <Image
                  src={s.image}
                  alt=""
                  fill
                  aria-hidden="true"
                  sizes="100vw"
                  className="scale-110 object-cover object-center blur-2xl"
                />
              )}
              <Image
                src={s.image}
                alt={s.title}
                fill
                priority={i === 0}
                sizes="100vw"
                className={`${s.fit === "contain" ? "object-contain object-center" : "object-cover object-center"} ${
                  s.imageDesktop ? "lg:hidden" : ""
                }`}
              />
              {s.imageDesktop && (
                <Image
                  src={s.imageDesktop}
                  alt={s.title}
                  fill
                  sizes="100vw"
                  className="hidden object-cover object-center lg:block"
                />
              )}

              {/* lapisan gelap agar teks terbaca */}
              {s.hideText !== true && (
                <div className="absolute inset-0 bg-gradient-to-t from-burgundy/80 via-burgundy/20 to-transparent" />
              )}

              {s.hideText !== true && (
              <div className="absolute inset-x-0 bottom-0 px-5 pb-14 sm:px-8 sm:pb-16 lg:px-12 lg:pb-20">
                <div className="mx-auto max-w-6xl">
                  {s.eyebrow && (
                    <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-petal/90 sm:text-xs">
                      {s.eyebrow}
                    </p>
                  )}
                  <h1 className="mt-1.5 max-w-xl font-display text-2xl leading-tight text-white sm:text-3xl lg:text-4xl">
                    {s.title}
                  </h1>
                  {s.subtitle && (
                    <p className="mt-1.5 max-w-lg text-[13px] leading-relaxed text-white/85 sm:text-sm">
                      {s.subtitle}
                    </p>
                  )}
                </div>
              </div>
              )}
            </Link>
          </div>
        ))}

        {total > 1 && (
          <>
            <button
              onClick={() => go(index - 1)}
              aria-label="Slide sebelumnya"
              className="absolute left-3 top-1/2 hidden -translate-y-1/2 rounded-full bg-white/25 p-2.5 text-white backdrop-blur transition hover:bg-white/40 sm:block"
            >
              ‹
            </button>
            <button
              onClick={() => go(index + 1)}
              aria-label="Slide berikutnya"
              className="absolute right-3 top-1/2 hidden -translate-y-1/2 rounded-full bg-white/25 p-2.5 text-white backdrop-blur transition hover:bg-white/40 sm:block"
            >
              ›
            </button>

            <div className="absolute bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-2">
              {slides.map((_, i) => (
                <button
                  key={i}
                  onClick={() => go(i)}
                  aria-label={`Ke slide ${i + 1}`}
                  aria-current={i === index}
                  className={`h-1.5 rounded-full transition-all ${
                    i === index ? "w-7 bg-white" : "w-1.5 bg-white/50 hover:bg-white/80"
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
