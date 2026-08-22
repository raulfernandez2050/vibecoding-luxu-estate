'use client';

import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import { useCallback, useTransition, useState, useEffect } from 'react';
import { useTranslation } from '@/lib/i18n/LanguageContext';
import FilterModal from '@/app/components/properties/FilterModal';

const CATEGORY_ITEMS = [
  { key: 'All', translationKey: 'hero.categories.all' },
  { key: 'House', translationKey: 'hero.categories.house' },
  { key: 'Apartment', translationKey: 'hero.categories.apartment' },
  { key: 'Villa', translationKey: 'hero.categories.villa' },
  { key: 'Penthouse', translationKey: 'hero.categories.penthouse' },
];

export default function HeroSection() {
  const { t } = useTranslation();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [, startTransition] = useTransition();

  const currentType = searchParams.get('type') ?? 'All';
  const currentSearch = searchParams.get('q') ?? '';

  const [searchInput, setSearchInput] = useState(currentSearch);
  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);
  const [isTyping, setIsTyping] = useState(false);

  // Sync input when URL changes (e.g., back navigation)
  useEffect(() => {
    setSearchInput(currentSearch);
  }, [currentSearch]);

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
      params.delete('page'); // reset pagination on filter change
      startTransition(() => {
        router.push(`${pathname}?${params.toString()}`);
      });
    },
    [router, pathname, searchParams]
  );

  // Debounced search — 300ms for snappy but not over-eager requests
  useEffect(() => {
    if (searchInput === currentSearch) {
      setIsTyping(false);
      return;
    }
    setIsTyping(true);
    const timer = setTimeout(() => {
      setIsTyping(false);
      updateParams({ q: searchInput });
    }, 300);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchInput]);

  const handleCategoryClick = (catKey: string) => {
    updateParams({ type: catKey });
  };

  const hasActiveFilters = Boolean(
    searchParams.get('loc') ||
    searchParams.get('minPrice') ||
    searchParams.get('maxPrice') ||
    searchParams.get('beds') ||
    searchParams.get('baths') ||
    searchParams.get('amenities')
  );

  return (
    <section className="py-12 md:py-16">
      <div className="max-w-3xl mx-auto text-center space-y-8">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-light text-nordic-dark dark:text-white leading-tight">
          {t('hero.titlePrefix')}{' '}
          <span className="relative inline-block text-nordic-dark dark:text-white font-medium after:content-[''] after:absolute after:bottom-2 after:left-0 after:w-full after:h-3 after:bg-primary/40 after:-z-10">
            {t('hero.titleSanctuary')}
          </span>
          .
        </h1>

        <div className="relative group max-w-2xl mx-auto">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <span className="material-icons text-nordic-muted text-2xl group-focus-within:text-mosque transition-colors">
              search
            </span>
          </div>
          <input
            className="block w-full pl-12 pr-36 py-4 rounded-xl border-none bg-white dark:bg-white/5 text-nordic-dark dark:text-white shadow-soft placeholder-nordic-muted/60 focus:ring-2 focus:ring-mosque focus:bg-white dark:focus:bg-white/10 transition-all text-lg outline-none"
            placeholder={t('hero.searchPlaceholder')}
            type="text"
            value={searchInput}
            onChange={(e) => {
              setSearchInput(e.target.value);
            }}
          />
          {/* Typing indicator */}
          {isTyping && (
            <div className="absolute inset-y-0 right-28 flex items-center pointer-events-none">
              <span className="material-icons text-mosque text-lg animate-spin">refresh</span>
            </div>
          )}
          <button
            type="button"
            onClick={() => {
              setIsTyping(false);
              updateParams({ q: searchInput });
            }}
            className="absolute inset-y-2 right-2 px-6 bg-mosque hover:bg-mosque/90 text-white font-medium rounded-lg transition-colors flex items-center justify-center shadow-lg shadow-mosque/20 cursor-pointer"
          >
            {t('hero.searchButton')}
          </button>
        </div>

        <div className="flex items-center justify-center gap-3 overflow-x-auto hide-scroll py-2 px-4 -mx-4">
          {CATEGORY_ITEMS.map((cat) => {
            const isSelected = currentType === cat.key || (cat.key === 'All' && currentType === 'All');
            return (
              <button
                key={cat.key}
                type="button"
                onClick={() => handleCategoryClick(cat.key)}
                className={`whitespace-nowrap px-5 py-2 rounded-full text-sm font-medium transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-nordic-dark text-white shadow-lg shadow-nordic-dark/10 transition-transform hover:-translate-y-0.5'
                    : 'bg-white dark:bg-white/5 border border-nordic-dark/5 text-nordic-muted hover:text-nordic-dark hover:border-mosque/50 hover:bg-mosque/5'
                }`}
              >
                {t(cat.translationKey)}
              </button>
            );
          })}
          <div className="w-px h-6 bg-nordic-dark/10 mx-2"></div>
          <button
            type="button"
            onClick={() => setIsFilterModalOpen(true)}
            className={`whitespace-nowrap flex items-center gap-1.5 px-4 py-2 rounded-full font-medium text-sm transition-all cursor-pointer ${
              hasActiveFilters
                ? 'bg-mosque text-white shadow-md shadow-mosque/20'
                : 'text-nordic-dark dark:text-white hover:bg-black/5 dark:hover:bg-white/5 border border-transparent'
            }`}
          >
            <span className="material-icons text-base">tune</span> {t('hero.filtersButton')}
            {hasActiveFilters && (
              <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
            )}
          </button>
        </div>
      </div>

      {/* Advanced Filter Modal */}
      <FilterModal
        isOpen={isFilterModalOpen}
        onClose={() => setIsFilterModalOpen(false)}
      />
    </section>
  );
}
