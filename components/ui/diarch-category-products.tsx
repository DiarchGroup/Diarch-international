"use client";

import Image, { type StaticImageData } from "next/image";

export type CategoryProduct = {
  src: StaticImageData;
  alt: string;
  name: string;
  tagline: string;
};

const DiarchCategoryProducts = ({ products }: { products: CategoryProduct[] }) => {
  return (
    <section className="w-full px-4 pb-20 sm:px-6 md:px-10 md:pb-28" style={{ backgroundColor: "#E1E0CC" }}>
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <div key={product.name} className="flex flex-col gap-4">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-black/10 shadow-xl">
              <Image
                src={product.src}
                alt={product.alt}
                fill
                placeholder="blur"
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover"
              />
            </div>
            <div>
              <h3 className="text-xl font-medium tracking-tight text-black">{product.name}</h3>
              <p className="mt-1 text-sm text-black/60">{product.tagline}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export { DiarchCategoryProducts };
