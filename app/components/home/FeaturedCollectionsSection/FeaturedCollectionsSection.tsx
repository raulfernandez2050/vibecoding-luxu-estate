'use client';

import { useTranslation } from '@/lib/i18n/LanguageContext';
import CollectionCard from '@/app/components/properties/CollectionCard/CollectionCard';
import { Property } from '@/lib/queries/properties';

interface FeaturedCollectionsSectionProps {
  displayedFeatured: Property[];
}

export default function FeaturedCollectionsSection({
  displayedFeatured,
}: FeaturedCollectionsSectionProps) {
  const { t } = useTranslation();

  return (
    <section className="mb-16">
      <div className="flex items-end justify-between mb-8">
        <div>
          <h2 className="text-2xl font-light text-nordic-dark dark:text-white">
            {t('featured.title')}
          </h2>
          <p className="text-nordic-muted mt-1 text-sm">
            {t('featured.subtitle')}
          </p>
        </div>
        <a
          href="#"
          className="hidden sm:flex items-center gap-1 text-sm font-medium text-mosque hover:opacity-70 transition-opacity"
        >
          {t('featured.viewAll')}{' '}
          <span className="material-icons text-sm">arrow_forward</span>
        </a>
      </div>

      {displayedFeatured.length === 0 ? (
        <div className="p-8 text-center bg-white dark:bg-white/5 rounded-2xl border border-dashed border-nordic-dark/10 dark:border-white/10">
          <span className="material-icons text-3xl text-amber-500 mb-2 block">
            star_outline
          </span>
          <p className="text-nordic-dark dark:text-white font-medium text-sm">
            {t('featured.noFeatured')}
          </p>
          <p className="text-nordic-muted text-xs mt-1">
            {t('featured.noFeaturedSub')}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {displayedFeatured.map((collection) => (
            <CollectionCard
              key={collection.id}
              collection={{
                id: collection.id,
                title: collection.title,
                location: collection.location,
                price: collection.price,
                badge: collection.badge ?? t('featured.badge'),
                beds: collection.beds,
                baths: collection.baths,
                area: collection.area,
                images: collection.images,
                alt: collection.alt,
                is_featured: collection.is_featured,
                slug: collection.slug,
              }}
            />
          ))}
        </div>
      )}
    </section>
  );
}
