"use client";

import Image from "next/image";
import { useState } from "react";

export default function ProductGallery({ images, title }) {
  const [current, setCurrent] = useState(0);

  return (
    <div className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
      <div className="relative h-80 sm:h-96">
        <Image
          src={images[current]}
          alt={title}
          fill
          loading="eager"
          sizes="(min-width: 1024px) 25vw, 100vw"
          className="object-contain"
        />
      </div>

      {images.length > 1 && (
        <ul className="mt-4 flex gap-2 overflow-x-auto p-1">
          {images.map((image, index) => (
            <li key={image} className="shrink-0">
              <button
                type="button"
                aria-label={`Show image ${index + 1} of ${images.length}`}
                aria-current={index === current}
                onClick={() => setCurrent(index)}
                className="relative block h-24 w-20 overflow-hidden rounded-lg border-2 border-transparent opacity-70 transition-opacity hover:opacity-100 aria-[current=true]:border-primary-600 aria-[current=true]:opacity-100"
              >
                <Image src={image} alt="" fill sizes="80px" className="object-contain" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
