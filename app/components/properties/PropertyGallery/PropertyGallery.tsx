'use client';

import { useState } from 'react';
import Image from 'next/image';

interface PropertyGalleryProps {
  images: string[];
  alt: string;
}

export default function PropertyGallery({ images, alt }: PropertyGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const thumbnailLabels = ['Exterior', 'Living Room', 'Kitchen', 'Master Bedroom', 'Bathroom', 'Pool'];

  return (
    <>
      {/* Main image + thumbnails */}
      <div className="space-y-4">
        {/* Hero image */}
        <div
          className="relative aspect-[16/10] overflow-hidden rounded-xl shadow-sm group cursor-pointer"
          onClick={() => setLightboxOpen(true)}
        >
          <Image
            src={images[activeIndex]}
            alt={`${alt} - photo ${activeIndex + 1}`}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 66vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          {/* Badges */}
          <div className="absolute top-4 left-4 flex gap-2 z-10">
            <span className="bg-mosque text-white text-xs font-medium px-3 py-1.5 rounded-full uppercase tracking-wider shadow-sm">
              Premium
            </span>
            <span className="bg-white/90 backdrop-blur text-nordic text-xs font-medium px-3 py-1.5 rounded-full uppercase tracking-wider shadow-sm">
              New
            </span>
          </div>
          {/* View all button */}
          <button
            className="absolute bottom-4 right-4 bg-white/90 hover:bg-white text-nordic-dark px-4 py-2 rounded-lg text-sm font-medium shadow-lg backdrop-blur transition-all flex items-center gap-2"
            onClick={(e) => { e.stopPropagation(); setLightboxOpen(true); }}
          >
            <span className="material-icons text-sm">grid_view</span>
            View All Photos
          </button>
          {/* Counter */}
          <div className="absolute bottom-4 left-4 bg-black/40 backdrop-blur text-white text-xs px-3 py-1 rounded-full">
            {activeIndex + 1} / {images.length}
          </div>
        </div>

        {/* Thumbnails strip */}
        <div className="flex gap-3 overflow-x-auto scrollbar-hide pb-1 snap-x">
          {images.map((src, idx) => (
            <button
              key={idx}
              onClick={() => setActiveIndex(idx)}
              className={`flex-none w-48 aspect-[4/3] rounded-lg overflow-hidden cursor-pointer transition-all snap-start relative ${
                idx === activeIndex
                  ? 'ring-2 ring-mosque ring-offset-2 ring-offset-clear-day opacity-100'
                  : 'opacity-60 hover:opacity-100'
              }`}
            >
              <Image
                src={src}
                alt={thumbnailLabels[idx] ?? `Photo ${idx + 1}`}
                fill
                sizes="192px"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={() => setLightboxOpen(false)}
        >
          <button
            className="absolute top-4 right-4 text-white bg-white/10 hover:bg-white/20 p-2 rounded-full transition-colors"
            onClick={() => setLightboxOpen(false)}
          >
            <span className="material-icons text-2xl">close</span>
          </button>
          <button
            className="absolute left-4 top-1/2 -translate-y-1/2 text-white bg-white/10 hover:bg-white/20 p-2 rounded-full transition-colors"
            onClick={(e) => {
              e.stopPropagation();
              setActiveIndex((prev) => (prev - 1 + images.length) % images.length);
            }}
          >
            <span className="material-icons text-2xl">chevron_left</span>
          </button>
          <div
            className="relative w-full max-w-5xl aspect-[16/9]"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={images[activeIndex]}
              alt={`${alt} - photo ${activeIndex + 1}`}
              fill
              sizes="100vw"
              className="object-contain"
            />
          </div>
          <button
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white bg-white/10 hover:bg-white/20 p-2 rounded-full transition-colors"
            onClick={(e) => {
              e.stopPropagation();
              setActiveIndex((prev) => (prev + 1) % images.length);
            }}
          >
            <span className="material-icons text-2xl">chevron_right</span>
          </button>
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white/60 text-sm">
            {activeIndex + 1} / {images.length}
          </div>
        </div>
      )}
    </>
  );
}
