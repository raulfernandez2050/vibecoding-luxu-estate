'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Property } from '@/lib/queries/properties';

interface PropertyCardProps {
  property: Property;
}

export default function PropertyCard({ property }: PropertyCardProps) {
  const [isFavorite, setIsFavorite] = useState(false);

  const badgeBg =
    property.type === 'FOR RENT' ? 'bg-mosque/90' : 'bg-nordic-dark/90';

  const href = property.slug ? `/properties/${property.slug}` : '#';

  return (
    <article
      className={`bg-white dark:bg-white/5 rounded-xl overflow-hidden shadow-card hover:shadow-soft transition-all duration-300 group h-full flex flex-col`}
    >
      <Link href={href} className="flex flex-col flex-grow">
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image
            alt={property.alt}
            src={property.images[0]}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setIsFavorite(!isFavorite);
            }}
            className={`absolute top-3 right-3 p-2 rounded-full transition-colors z-10 ${
              isFavorite
                ? 'bg-mosque text-white'
                : 'bg-white/90 dark:bg-black/50 text-nordic-dark dark:text-white hover:bg-mosque hover:text-white'
            }`}
            aria-label="Save to favorites"
          >
            <span className="material-icons text-lg">
              {isFavorite ? 'favorite' : 'favorite_border'}
            </span>
          </button>
          <div
            className={`absolute bottom-3 left-3 ${badgeBg} text-white text-xs font-bold px-2 py-1 rounded`}
          >
            {property.type}
          </div>
        </div>
        <div className="p-4 flex flex-col flex-grow">
          <div className="flex justify-between items-baseline mb-2">
            <h3 className="font-bold text-lg text-nordic-dark dark:text-white">
              {property.price}
              {property.period && (
                <span className="text-sm font-normal text-nordic-muted">
                  {property.period}
                </span>
              )}
            </h3>
          </div>
          <h4 className="text-nordic-dark dark:text-gray-200 font-medium truncate mb-1">
            {property.title}
          </h4>
          <p className="text-nordic-muted text-xs mb-4">{property.location}</p>
          <div className="mt-auto flex items-center justify-between pt-3 border-t border-gray-100 dark:border-white/10">
            <div className="flex items-center gap-1 text-nordic-muted text-xs">
              <span className="material-icons text-sm text-mosque/80">king_bed</span>{' '}
              {property.beds}
            </div>
            <div className="flex items-center gap-1 text-nordic-muted text-xs">
              <span className="material-icons text-sm text-mosque/80">bathtub</span>{' '}
              {property.baths}
            </div>
            <div className="flex items-center gap-1 text-nordic-muted text-xs">
              <span className="material-icons text-sm text-mosque/80">
                square_foot
              </span>{' '}
              {property.area}
            </div>
          </div>
        </div>
      </Link>
    </article>
  );
}
