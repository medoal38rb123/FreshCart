"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import shoppingImage from "../../data/shopping.jpg";

const slides = [
  {
    eyebrow: "FreshCart Daily Market",
    title: "Fresh Products Delivered to your Door",
    description: "Get 20% off your first order",
    primaryAction: "Shop Now",
    secondaryAction: "View Deals",
  },
  {
    eyebrow: "Picked Fresh Every Day",
    title: "Bring Home the Freshest Produce",
    description: "Discover seasonal fruit and vegetables for every meal",
    primaryAction: "Explore Produce",
    secondaryAction: "Browse Categories",
  },
  {
    eyebrow: "Good Food, Made Easy",
    title: "Your Weekly Shop, Delivered Fresh",
    description: "Find everyday essentials and fresh favorites in one place",
    primaryAction: "Start Shopping",
    secondaryAction: "See What's New",
  },
];

function ArrowIcon({ direction }: { direction: "left" | "right" }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-6 w-6">
      <path
        d={direction === "left" ? "m14.5 5-7 7 7 7" : "m9.5 5 7 7-7 7"}
        stroke="#16A851"
        strokeWidth="2.5"
      />
    </svg>
  );
}

export default function HomeHero() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [slideDirection, setSlideDirection] = useState<"left" | "right">("right");
  const slide = slides[activeSlide];

  function showSlide(offset: number) {
    setSlideDirection(offset > 0 ? "right" : "left");
    setActiveSlide(
      (current) => (current + offset + slides.length) % slides.length,
    );
  }

  return (
    <section
      aria-label="Featured offers"
      aria-roledescription="carousel"
      className="relative isolate flex min-h-97.5 items-center overflow-hidden bg-[#dff5d8] text-white sm:min-h-113.75 lg:min-h-130"
    >
      <Image
        src={shoppingImage}
        alt="Fresh vegetables and produce at the market"
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover object-center"
      />
      <div className="absolute inset-0 -z-10 bg-[#77d781]/75" />
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-[#08a94e]/85 via-[#20b958]/55 to-[#20b958]/15" />

      <div className="mx-auto w-full max-w-[1680px] px-7 py-16 sm:px-12 lg:px-24">
        <div
          key={activeSlide}
          aria-live="polite"
          className={`max-w-172.5 ${
            slideDirection === "right"
              ? "animate-carousel-from-right"
              : "animate-carousel-from-left"
          }`}
        >
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-white/90 sm:text-sm">
            {slide.eyebrow}
          </p>
          <h1 className="text-4xl font-extrabold leading-[1.08] tracking-tight drop-shadow-sm sm:text-5xl lg:text-6xl">
            {slide.title}
          </h1>
          <p className="mt-5 text-base text-white/95 sm:text-lg">
            {slide.description}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/shop"
              className="rounded-lg bg-white px-6 py-3 text-sm font-bold text-[#078c4c] transition-colors hover:bg-[#f0fff6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {slide.primaryAction}
            </Link>
            <Link
              href="/shop"
              className="rounded-lg border border-white/85 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {slide.secondaryAction}
            </Link>
          </div>
        </div>
      </div>

      <button
        type="button"
        aria-label="Previous featured offer"
        onClick={() => showSlide(-1)}
        className="absolute left-4 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-[#08a94e] shadow-md transition hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:left-7 sm:h-12 sm:w-12"
      >
        <ArrowIcon direction="left" />
      </button>
      <button
        type="button"
        aria-label="Next featured offer"
        onClick={() => showSlide(1)}
        className="absolute right-4 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-[#08a94e] shadow-md transition hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:right-7 sm:h-12 sm:w-12"
      >
        <ArrowIcon direction="right" />
      </button>

      <div className="absolute bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-2">
        {slides.map((item, index) => (
          <button
            key={item.eyebrow}
            type="button"
            aria-label={`Show offer ${index + 1}`}
            aria-current={activeSlide === index ? "true" : undefined}
            onClick={() => {
              setSlideDirection(index > activeSlide ? "right" : "left");
              setActiveSlide(index);
            }}
            className={`h-2.5 rounded-full transition-all ${
              activeSlide === index
                ? "w-7 bg-white"
                : "w-2.5 bg-white/60 hover:bg-white/90"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
