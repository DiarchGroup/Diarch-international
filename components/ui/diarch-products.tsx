"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import Image, { type StaticImageData } from "next/image";
import { useCallback, useEffect, useState } from "react";

import productChilli from "@/public/productChilli.jpg";
import productCumin from "@/public/productCumin.jpg";
import productFoxnut from "@/public/productFoxnut.jpg";
import productRice from "@/public/productRice.jpg";
import productTurmeric from "@/public/productTurmeric.jpg";

type Product = {
  src: StaticImageData;
  name: string;
  tagline: string;
};

const PRODUCTS: Product[] = [
  { src: productTurmeric, name: "Turmeric", tagline: "High-curcumin, lab-tested" },
  { src: productChilli, name: "Red Chilli", tagline: "Sun-dried, vivid colour" },
  { src: productRice, name: "Rice", tagline: "Long-grain, milled to spec" },
  { src: productCumin, name: "Cumin", tagline: "Whole seed, aromatic" },
  { src: productFoxnut, name: "Foxnut", tagline: "Hand-popped makhana" },
];

export const DiarchProducts = () => {
  const total = PRODUCTS.length;
  const [currentIndex, setCurrentIndex] = useState(Math.floor(total / 2));

  const handleNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % total);
  }, [total]);

  const handlePrev = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  useEffect(() => {
    const timer = setInterval(handleNext, 4000);
    return () => clearInterval(timer);
  }, [handleNext]);

  const active = PRODUCTS[currentIndex];

  return (
    <section
      className="relative w-full overflow-hidden py-20 md:py-28"
      style={{ backgroundColor: "#E1E0CC" }}
    >
      <div className="mx-auto flex max-w-6xl flex-col items-center px-4 text-center">
        <span className="text-xs font-medium uppercase tracking-[0.3em] text-black/50">
          Our range
        </span>
        <h2
          className="mt-3 text-4xl font-medium tracking-tight sm:text-5xl md:text-6xl"
          style={{ color: "#000000" }}
        >
          {active.name}
        </h2>
        <p className="mt-2 text-base text-black/60 md:text-lg">{active.tagline}</p>

        {/* Coverflow showcase */}
        <div className="relative mt-12 flex h-90 w-full items-center justify-center md:h-115">
          <div className="relative flex h-full w-full items-center justify-center perspective-distant">
            {PRODUCTS.map((product, index) => {
              const offset = index - currentIndex;
              let pos = (offset + total) % total;
              if (pos > Math.floor(total / 2)) pos -= total;

              const isCenter = pos === 0;
              const isAdjacent = Math.abs(pos) === 1;

              return (
                <div
                  key={product.name}
                  className="absolute flex h-80 w-52 items-center justify-center transition-all duration-500 ease-in-out md:h-110 md:w-72"
                  style={{
                    transform: `translateX(${pos * 48}%) scale(${
                      isCenter ? 1 : isAdjacent ? 0.85 : 0.7
                    }) rotateY(${pos * -10}deg)`,
                    zIndex: isCenter ? 10 : isAdjacent ? 5 : 1,
                    opacity: isCenter ? 1 : isAdjacent ? 0.45 : 0,
                    filter: isCenter ? "blur(0px)" : "blur(4px)",
                    visibility: Math.abs(pos) > 1 ? "hidden" : "visible",
                  }}
                  aria-hidden={!isCenter}
                >
                  <Image
                    src={product.src}
                    alt={product.name}
                    fill
                    placeholder="blur"
                    sizes="(max-width: 768px) 208px, 288px"
                    className="rounded-3xl border border-black/10 object-cover shadow-2xl"
                  />
                </div>
              );
            })}
          </div>

          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous product"
            className="absolute left-2 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-black/15 bg-[#E1E0CC]/60 text-black backdrop-blur-sm transition-colors hover:bg-[#E1E0CC] sm:left-8"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next product"
            className="absolute right-2 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-black/15 bg-[#E1E0CC]/60 text-black backdrop-blur-sm transition-colors hover:bg-[#E1E0CC] sm:right-8"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        {/* Dots */}
        <div className="mt-8 flex items-center gap-2">
          {PRODUCTS.map((product, index) => (
            <button
              key={product.name}
              type="button"
              onClick={() => setCurrentIndex(index)}
              aria-label={`Show ${product.name}`}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === currentIndex
                  ? "w-6 bg-black"
                  : "w-2 bg-black/25 hover:bg-black/50"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default DiarchProducts;
