'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Property } from '@/app/data/mockProperties';
import { useTranslation } from '@/lib/i18n/LanguageContext';

interface PropertyCardProps {
  property: Property;
}

export default function PropertyCard({ property }: PropertyCardProps) {
  const { t } = useTranslation();
  const router = useRouter();
  const [isFavorite, setIsFavorite] = useState(false);
  const [isFeatured, setIsFeatured] = useState(Boolean(property.is_featured));
  const [isUpdatingFeatured, setIsUpdatingFeatured] = useState(false);

  const badgeBg =
    property.type === 'FOR RENT' ? 'bg-mosque/90' : 'bg-nordic-dark/90';

  const translatedBadge =
    property.type === 'FOR RENT'
      ? t('properties.forRent')
      : property.type === 'FOR SALE'
      ? t('properties.forSale')
      : property.type;

  const translatedPeriod = property.period
    ? property.period.includes('month')
      ? t('properties.perMonth')
      : property.period.includes('year')
      ? t('properties.perYear')
      : property.period
    : '';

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
          id: property.id,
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

  const href = property.slug ? `/properties/${property.slug}` : '#';

  return (
    <article
      className={`bg-white dark:bg-white/5 rounded-xl overflow-hidden shadow-card hover:shadow-soft transition-all duration-300 group cursor-pointer h-full flex flex-col ${
        property.visibility || ''
      }`}
    >
      <Link href={href} className="flex flex-col flex-grow">
        <div className="relative aspect-[4/3] overflow-hidden">
          <img
            alt={property.alt}
            src={property.images && property.images.length > 0 && property.images[0].trim() ? property.images[0] : 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80'}
            onError={(e) => {
              e.currentTarget.src = 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80';
            }}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />

          {/* Action Buttons */}
          <div className="absolute top-3 right-3 flex items-center gap-1.5 z-10">
            {/* Featured Toggle Button */}
            <button
              type="button"
              onClick={handleToggleFeatured}
              disabled={isUpdatingFeatured}
              title={isFeatured ? 'Remove from Featured' : 'Mark as Featured'}
              className={`p-2 rounded-full backdrop-blur-md transition-all cursor-pointer ${
                isFeatured
                  ? 'bg-amber-500 text-white shadow-md shadow-amber-500/30'
                  : 'bg-white/90 dark:bg-black/50 text-nordic-dark dark:text-white hover:bg-amber-500 hover:text-white'
              } ${isUpdatingFeatured ? 'opacity-50 cursor-wait' : ''}`}
              aria-label="Toggle featured"
            >
              <span className="material-icons text-lg block">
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
              className={`p-2 rounded-full backdrop-blur-md transition-colors cursor-pointer ${
                isFavorite
                  ? 'bg-mosque text-white'
                  : 'bg-white/90 dark:bg-black/50 text-nordic-dark dark:text-white hover:bg-mosque hover:text-white'
              }`}
              aria-label="Save to favorites"
            >
              <span className="material-icons text-lg block">
                {isFavorite ? 'favorite' : 'favorite_border'}
              </span>
            </button>
          </div>

          {/* Type Badge */}
          <div
            className={`absolute bottom-3 left-3 ${badgeBg} text-white text-xs font-bold px-2 py-1 rounded`}
          >
            {translatedBadge}
          </div>
        </div>
        <div className="p-4 flex flex-col flex-grow">
          <div className="flex justify-between items-baseline mb-2">
            <h3 className="font-bold text-lg text-nordic-dark dark:text-white">
              {property.price}
              {translatedPeriod && (
                <span className="text-sm font-normal text-nordic-muted">
                  {' '}{translatedPeriod}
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
              {property.beds} {t('properties.beds')}
            </div>
            <div className="flex items-center gap-1 text-nordic-muted text-xs">
              <span className="material-icons text-sm text-mosque/80">bathtub</span>{' '}
              {property.baths} {t('properties.baths')}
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
