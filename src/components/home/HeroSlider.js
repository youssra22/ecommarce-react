"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronLeft, faChevronRight } from "@fortawesome/free-solid-svg-icons";

const slides = [
  {
    title: "Fresh Products Delivered to your Door",
    text: "Get 20% off your first order",
    primary: { href: "/products", label: "Shop Now" },
    secondary: { href: "/categories", label: "View Categories" },
  },
  {
    title: "Premium Quality Guaranteed",
    text: "Fresh from farm to your table",
    primary: { href: "/products", label: "Shop Now" },
    secondary: { href: "/about", label: "Learn More" },
  },
  {
    title: "Fast & Free Delivery",
    text: "Same day delivery available",
    primary: { href: "/products", label: "Order Now" },
    secondary: { href: "/shipping", label: "Delivery Info" },
  },
];

const arrowClass =
  "absolute top-1/2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-lg text-primary-600 shadow-lg transition-all hover:scale-110 hover:bg-white md:flex";
const buttonClass =
  "inline-block rounded-lg border-2 border-white/50 px-6 py-2 font-semibold transition-transform hover:scale-105";

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const move = (step) =>
    setCurrent((index) => (index + step + slides.length) % slides.length);

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Highlights"
      className="relative overflow-hidden bg-primary-600 text-white"
    >
      <Image
        src="/home-slider.png"
        alt=""
        fill
        preload
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-linear-to-r from-green-500/90 to-green-400/50" />

      <div
        className="relative flex h-[400px] transition-transform duration-500 motion-reduce:transition-none"
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {slides.map(({ title, text, primary, secondary }, index) => (
          <div
            key={title}
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${slides.length}`}
            inert={index !== current}
            className="w-full shrink-0 content-center"
          >
            <div className="container mx-auto px-4 md:px-20">
              <h2 className="mb-4 max-w-96 text-3xl font-bold">{title}</h2>
              <p>{text}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Link
                  href={primary.href}
                  className={`${buttonClass} bg-white text-primary-700`}
                >
                  {primary.label}
                </Link>
                <Link href={secondary.href} className={buttonClass}>
                  {secondary.label}
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      <button
        type="button"
        aria-label="Previous slide"
        onClick={() => move(-1)}
        className={`${arrowClass} left-4`}
      >
        <FontAwesomeIcon icon={faChevronLeft} />
      </button>
      <button
        type="button"
        aria-label="Next slide"
        onClick={() => move(1)}
        className={`${arrowClass} right-4`}
      >
        <FontAwesomeIcon icon={faChevronRight} />
      </button>

      <div className="absolute inset-x-0 bottom-3 flex justify-center">
        {slides.map(({ title }, index) => (
          <button
            key={title}
            type="button"
            aria-label={`Go to slide ${index + 1}`}
            aria-current={index === current}
            onClick={() => setCurrent(index)}
            className="group p-2"
          >
            <span className="block h-3 w-3 rounded-full bg-white/60 transition-all group-aria-[current=true]:w-8 group-aria-[current=true]:bg-white" />
          </button>
        ))}
      </div>
    </section>
  );
}
