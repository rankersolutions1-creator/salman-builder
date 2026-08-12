"use client";

import { useState } from "react";

export default function Gallery({ images, name }: { images: string[]; name: string }) {
  const [active, setActive] = useState(0);
  const [lightbox, setLightbox] = useState<number | null>(null);

  if (!images.length) {
    return (
      <div className="grid h-96 place-items-center rounded-2xl bg-slate-200 text-slate-400">
        <i className="fa-solid fa-house text-7xl" />
      </div>
    );
  }

  const current = images[active];

  return (
    <>
      <div className="card-img-zoom relative h-[420px] overflow-hidden rounded-2xl shadow-sm">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={current}
          alt={`${name} image ${active + 1}`}
          className="h-full w-full cursor-zoom-in object-cover"
          onDoubleClick={() => setLightbox(active)}
        />
        <span className="absolute bottom-4 right-4 rounded-full bg-black/60 px-3 py-1 text-xs text-white backdrop-blur">
          <i className="fa-solid fa-magnifying-glass-plus mr-1" />
          Double-click to zoom
        </span>
        <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-navy">
          {active + 1} / {images.length}
        </span>
      </div>

      {images.length > 1 && (
        <div className="mt-4 grid grid-cols-6 gap-3">
          {images.map((img, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`h-20 overflow-hidden rounded-lg border-2 transition ${
                i === active ? "border-[#c9a227]" : "border-transparent opacity-70 hover:opacity-100"
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={img} alt="" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      )}

      {lightbox !== null && (
        <div
          className="fixed inset-0 z-[200] flex items-center justify-center bg-black/90 p-6"
          onClick={() => setLightbox(null)}
        >
          <button
            className="absolute right-5 top-5 grid h-10 w-10 place-items-center rounded-full bg-white/20 text-white"
            onClick={() => setLightbox(null)}
            aria-label="Close zoom"
          >
            <i className="fa-solid fa-xmark" />
          </button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={images[lightbox]}
            alt={`${name} zoom`}
            className="max-h-[85vh] max-w-full rounded-lg object-contain"
            onClick={(e) => e.stopPropagation()}
          />
          <div className="absolute bottom-5 flex gap-3">
            <button
              className="grid h-11 w-11 place-items-center rounded-full bg-white/20 text-white"
              onClick={(e) => {
                e.stopPropagation();
                setLightbox((lightbox - 1 + images.length) % images.length);
              }}
              aria-label="Previous"
            >
              <i className="fa-solid fa-chevron-left" />
            </button>
            <button
              className="grid h-11 w-11 place-items-center rounded-full bg-white/20 text-white"
              onClick={(e) => {
                e.stopPropagation();
                setLightbox((lightbox + 1) % images.length);
              }}
              aria-label="Next"
            >
              <i className="fa-solid fa-chevron-right" />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
