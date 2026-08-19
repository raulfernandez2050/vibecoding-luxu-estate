'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { FeaturedCollection } from '@/app/data/mockProperties';
import { useTranslation } from '@/lib/i18n/LanguageContext';

interface CollectionCardProps {
  collection: FeaturedCollection & { is_featured?: boolean; slug?: string | null };
}

export default function CollectionCard({ collection }: CollectionCardProps) {
  const { t } = useTranslation();
  const router = useRouter();
  const [isFavorite, setIsFavorite] = useState(false);
  const [isFeatured, setIsFeatured] = useState(
    collection.is_featured !== undefined ? collection.is_featured : true
  );
  const [isUpdatingFeatured, setIsUpdatingFeatured] = useState(false);

  const handleToggleFeatured = async (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    if (isUpdatingFeatured) return;

    const newFeaturedState = !isFeatured;
    setIsFeatured(newFeaturedState);
    setIsUpdatingFeatured(true);

    try {
      const res = await fetch('/api/properties/toggle-featured', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: collection.id,
          is_featured: newFeaturedState,
        }),
      });

      if (!res.ok) {
        setIsFeatured(!newFeaturedState);
        console.error('Failed to update featured status');
      } else {
        router.refresh();
      }
    } catch (err) {
      setIsFeatured(!newFeaturedState);
      console.error('Error toggling featured status:', err);
    } finally {
      setIsUpdatingFeatured(false);
    }
  };

  const href = collection.slug ? `/properties/${collection.slug}` : '#';

  return (
    <div className="group relative rounded-xl overflow-hidden shadow-soft bg-white dark:bg-white/5 cursor-pointer">
      <Link href={href} className="block">
        <div className="aspect-[4/3] w-full overflow-hidden relative">
          <img
            alt={collection.alt}
            src={collection.images && collection.images.length > 0 ? collection.images[0] : ''}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute top-4 left-4 bg-white/90 dark:bg-black/80 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider text-nordic-dark dark:text-white">
            {collection.badge || t('featured.badge')}
          </div>

          {/* Action Buttons */}
          <div className="absolute top-4 right-4 flex items-center gap-2 z-10">
            {/* Featured Toggle Button */}
            <button
              type="button"
              onClick={handleToggleFeatured}
              disabled={isUpdatingFeatured}
              title={isFeatured ? 'Remove from Featured' : 'Mark as Featured'}
              className={`w-10 h-10 rounded-full backdrop-blur-sm flex items-center justify-center transition-all cursor-pointer ${
                isFeatured
                  ? 'bg-amber-500 text-white shadow-md shadow-amber-500/30'
                  : 'bg-white/90 dark:bg-black/60 text-nordic-dark dark:text-white hover:bg-amber-500 hover:text-white'
              } ${isUpdatingFeatured ? 'opacity-50 cursor-wait' : ''}`}
              aria-label="Toggle featured"
            >
              <span className="material-icons text-xl">
                {isFeatured ? 'star' : 'star_border'}
              </span>
            </button>

            {/* Favorite Button */}
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setIsFavorite(!isFavorite);
              }}
              className={`w-10 h-10 rounded-full backdrop-blur-sm flex items-center justify-center transition-all cursor-pointer ${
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
          </div>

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
              <span className="material-icons text-lg">king_bed</span> {collection.beds} {t('properties.beds')}
            </div>
            <div className="flex items-center gap-2 text-nordic-muted text-sm">
              <span className="material-icons text-lg">bathtub</span> {collection.baths} {t('properties.baths')}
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
