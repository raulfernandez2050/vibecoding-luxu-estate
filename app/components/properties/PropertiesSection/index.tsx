'use client';

import { useRouter, useSearchParams, usePathname } from 'next/navigation';
import { useCallback, useTransition, useState, useEffect } from 'react';
import { PropertyCard } from '@/app/components/properties';
import { Pagination } from '@/app/components/properties/Pagination';
import { Property } from '@/lib/queries/properties';

interface PropertiesSectionProps {
  initialProperties: Property[];
  total: number;
  totalPages: number;
  currentPage: number;
  initialTab: 'All' | 'Buy' | 'Rent';
  initialPropertyType: string;
  initialSearch: string;
}

const PROPERTY_TYPES = ['All', 'House', 'Apartment', 'Villa', 'Penthouse'];
const MARKET_TABS: ('All' | 'Buy' | 'Rent')[] = ['All', 'Buy', 'Rent'];

export function PropertiesSection({
  initialProperties,
  total,
  totalPages,
  currentPage,
  initialTab,
  initialPropertyType,
  initialSearch,
}: PropertiesSectionProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  const [searchInput, setSearchInput] = useState(initialSearch);

  // Debounced search — push to URL after 400ms idle
  useEffect(() => {
    const timer = setTimeout(() => {
      if (searchInput !== initialSearch) {
        updateParams({ q: searchInput, page: '1' });
      }
    }, 400);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchInput]);

  const updateParams = useCallback(
    (updates: Record<string, string>) => {
      const params = new URLSearchParams(searchParams.toString());
      Object.entries(updates).forEach(([key, val]) => {
        if (val === '' || val === 'All') {
          params.delete(key);
        } else {
          params.set(key, val);
        }
      });
      // Always reset page when filters change (unless explicitly setting page)
      startTransition(() => {
        router.push(`${pathname}?${params.toString()}`);
      });
    },
    [router, pathname, searchParams]
  );

  const handleTabChange = (tab: 'All' | 'Buy' | 'Rent') => {
    updateParams({ tab, page: '1' });
  };

  const handleTypeChange = (type: string) => {
    updateParams({ type, page: '1' });
  };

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
            New in Market
          </h2>
          <p className="text-nordic-muted mt-1 text-sm">
            {isPending
              ? 'Updating…'
              : `Fresh opportunities added this week (${total} available).`}
          </p>
        </div>

        {/* Market Tab Filter */}
        <div className="flex items-center gap-3">
          <div className="hidden md:flex bg-white dark:bg-white/5 p-1 rounded-lg">
            {MARKET_TABS.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => handleTabChange(tab)}
                className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all cursor-pointer ${
                  initialTab === tab
                    ? 'bg-nordic-dark text-white shadow-sm'
                    : 'text-nordic-muted hover:text-nordic-dark dark:hover:text-white'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Property Type Filter */}
      <div className="flex gap-2 flex-wrap mb-6">
        {PROPERTY_TYPES.map((type) => (
          <button
            key={type}
            type="button"
            onClick={() => handleTypeChange(type)}
            className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all cursor-pointer ${
              initialPropertyType === type || (type === 'All' && initialPropertyType === 'All')
                ? 'bg-mosque text-white border-mosque shadow-sm shadow-mosque/25'
                : 'bg-white dark:bg-white/5 border-nordic-dark/10 dark:border-white/10 text-nordic-muted hover:border-mosque hover:text-mosque'
            }`}
          >
            {type}
          </button>
        ))}
      </div>

      {/* Search Bar */}
      <div className="relative mb-8">
        <span className="material-icons absolute left-3 top-1/2 -translate-y-1/2 text-nordic-muted text-base pointer-events-none">
          search
        </span>
        <input
          type="text"
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          placeholder="Search by title, location or price…"
          className="w-full pl-9 pr-4 py-2.5 rounded-lg bg-white dark:bg-white/5 border border-nordic-dark/10 dark:border-white/10 text-nordic-dark dark:text-white placeholder:text-nordic-muted text-sm focus:outline-none focus:border-mosque transition-colors"
        />
        {isPending && (
          <span className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 border-2 border-mosque border-t-transparent rounded-full animate-spin" />
        )}
      </div>

      {/* Properties Grid */}
      {initialProperties.length === 0 ? (
        <div className="text-center py-16 bg-white dark:bg-white/5 rounded-2xl">
          <span className="material-icons text-4xl text-nordic-muted mb-3 block">
            search_off
          </span>
          <p className="text-nordic-muted text-base">
            No properties found matching your filters.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchInput('');
              router.push(pathname);
            }}
            className="mt-4 px-4 py-2 bg-mosque text-white text-sm font-medium rounded-lg hover:bg-mosque/90 transition-colors cursor-pointer"
          >
            Reset filters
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
