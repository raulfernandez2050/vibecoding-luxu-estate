'use client';

import { useRouter, useSearchParams, usePathname } from 'next/navigation';
import { useTransition } from 'react';
import { useTranslation } from '@/lib/i18n/LanguageContext';
import { PropertyCard } from '@/app/components/properties';
import { Pagination } from '@/app/components/properties/Pagination';
import { Property } from '@/lib/queries/properties';

interface PropertiesSectionProps {
  initialProperties: Property[];
  total: number;
  totalPages: number;
  currentPage: number;
  initialTab?: 'All' | 'Buy' | 'Rent';
  initialPropertyType?: string;
  initialSearch?: string;
}

export function PropertiesSection({
  initialProperties,
  total,
  totalPages,
  currentPage,
}: PropertiesSectionProps) {
  const { t } = useTranslation();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isPending] = useTransition();

  // Build search params object for Pagination component
  const currentSearchParams: Record<string, string> = {};
  searchParams.forEach((val, key) => {
    if (key !== 'page') currentSearchParams[key] = val;
  });

  return (
    <section>
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
        <div>
          <h2 className="text-2xl font-light text-nordic-dark dark:text-white">
            {t('properties.newInMarket')}
          </h2>
          <p className="text-nordic-muted mt-1 text-sm">
            {isPending
              ? t('properties.updating')
              : t('properties.freshOpportunities', { total })}
          </p>
        </div>
      </div>

      {/* Properties Grid */}
      {initialProperties.length === 0 ? (
        <div className="text-center py-16 bg-white dark:bg-white/5 rounded-2xl">
          <span className="material-icons text-4xl text-nordic-muted mb-3 block">
            search_off
          </span>
          <p className="text-nordic-muted text-base">
            {t('properties.noPropertiesFound')}
          </p>
          <button
            type="button"
            onClick={() => {
              router.push(pathname);
            }}
            className="mt-4 px-4 py-2 bg-mosque text-white text-sm font-medium rounded-lg hover:bg-mosque/90 transition-colors cursor-pointer"
          >
            {t('properties.resetFilters')}
          </button>
        </div>
      ) : (
        <div
          className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 transition-opacity duration-200 ${
            isPending ? 'opacity-50 pointer-events-none' : 'opacity-100'
          }`}
        >
          {initialProperties.map((property) => (
            <PropertyCard
              key={property.id}
              property={{
                id: property.id,
                title: property.title,
                location: property.location,
                price: property.price,
                period: property.period ?? undefined,
                type: property.type,
                category: property.category,
                propertyType: property.property_type,
                beds: property.beds,
                baths: property.baths,
                area: property.area,
                images: property.images,
                alt: property.alt,
                is_featured: property.is_featured,
                slug: property.slug,
              }}
            />
          ))}
        </div>
      )}

      {/* Pagination */}
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        basePath={pathname}
        searchParams={currentSearchParams}
      />
    </section>
  );
}
