'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

interface CollectionCardData {
  id: string;
  title: string;
  location: string;
  price: string;
  badge: string;
  beds: number;
  baths: number;
  area: string;
  images: string[];
  alt: string;
  is_featured?: boolean;
  slug?: string | null;
}

interface CollectionCardProps {
  collection: CollectionCardData;
}

export default function CollectionCard({ collection }: CollectionCardProps) {
  const [isFavorite, setIsFavorite] = useState(false);

  const href = collection.slug ? `/properties/${collection.slug}` : '#';

  return (
    <div className="group relative rounded-xl overflow-hidden shadow-soft bg-white dark:bg-white/5">
      <Link href={href} className="block">
        <div className="aspect-[4/3] w-full overflow-hidden relative">
          <Image
            alt={collection.alt}
            src={collection.images[0]}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            priority
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute top-4 left-4 bg-white/90 dark:bg-black/80 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider text-nordic-dark dark:text-white">
            {collection.badge}
          </div>
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setIsFavorite(!isFavorite);
            }}
            className={`absolute top-4 right-4 w-10 h-10 rounded-full backdrop-blur-sm flex items-center justify-center transition-all z-10 ${
              isFavorite
                ? 'bg-mosque text-white'
                : 'bg-white/90 dark:bg-black/60 text-nordic-dark dark:text-white hover:bg-mosque hover:text-white'
            }`}
            aria-label="Save to favorites"
          >
            <span className="material-icons text-xl">
              {isFavorite ? 'favorite' : 'favorite_border'}
            </span>
          </button>
          <div className="absolute bottom-0 inset-x-0 h-1/2 bg-gradient-to-t from-black/60 to-transparent opacity-60"></div>
        </div>
        <div className="p-6 relative">
          <div className="flex justify-between items-start mb-2">
            <div>
              <h3 className="text-xl font-medium text-nordic-dark dark:text-white group-hover:text-mosque transition-colors">
                {collection.title}
              </h3>
              <p className="text-nordic-muted text-sm flex items-center gap-1 mt-1">
                <span className="material-icons text-sm">place</span> {collection.location}
              </p>
            </div>
            <span className="text-xl font-semibold text-mosque dark:text-primary">
              {collection.price}
            </span>
          </div>
          <div className="flex items-center gap-6 mt-6 pt-6 border-t border-nordic-dark/5 dark:border-white/10">
            <div className="flex items-center gap-2 text-nordic-muted text-sm">
              <span className="material-icons text-lg">king_bed</span> {collection.beds} Beds
            </div>
            <div className="flex items-center gap-2 text-nordic-muted text-sm">
              <span className="material-icons text-lg">bathtub</span> {collection.baths} Baths
            </div>
            <div className="flex items-center gap-2 text-nordic-muted text-sm">
              <span className="material-icons text-lg">square_foot</span> {collection.area}
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
}
