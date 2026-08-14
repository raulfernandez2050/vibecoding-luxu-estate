'use client';

import { useState, useMemo } from 'react';
import { Navbar } from '@/app/components/layout';
import { HeroSection } from '@/app/components/home';
import { CollectionCard, PropertyCard } from '@/app/components/properties';
import { featuredCollections, newProperties, Property } from '@/app/data/mockProperties';

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [marketTab, setMarketTab] = useState<'All' | 'Buy' | 'Rent'>('All');
  const [visibleCount, setVisibleCount] = useState<number>(8);
  const [isLoadingMore, setIsLoadingMore] = useState<boolean>(false);

  // Filter properties based on Hero category filter, Market tab filter, and search query
  const filteredProperties = useMemo(() => {
    return newProperties.filter((property) => {
      // Hero category filter
      if (selectedCategory !== 'All' && property.propertyType !== selectedCategory) {
        return false;
      }
      // Market tab filter (Buy / Rent)
      if (marketTab === 'Buy' && property.category !== 'buy') {
        return false;
      }
      if (marketTab === 'Rent' && property.category !== 'rent') {
        return false;
      }
      // Search query filter
      if (searchQuery.trim() !== '') {
        const query = searchQuery.toLowerCase();
        const matchTitle = property.title.toLowerCase().includes(query);
        const matchLocation = property.location.toLowerCase().includes(query);
        const matchPrice = property.price.toLowerCase().includes(query);
        if (!matchTitle && !matchLocation && !matchPrice) {
          return false;
        }
      }
      return true;
    });
  }, [selectedCategory, marketTab, searchQuery]);

  const handleLoadMore = () => {
    setIsLoadingMore(true);
    setTimeout(() => {
      setVisibleCount((prev) => prev + 4);
      setIsLoadingMore(false);
    }, 400);
  };

  const hasMoreProperties = visibleCount < filteredProperties.length;

  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark text-nordic-dark dark:text-white selection:bg-mosque selection:text-white">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <HeroSection
          selectedCategory={selectedCategory}
          onSelectCategory={(cat) => {
            setSelectedCategory(cat);
            setVisibleCount(8);
          }}
          searchQuery={searchQuery}
          onSearchChange={(q) => {
            setSearchQuery(q);
            setVisibleCount(8);
          }}
        />

        {/* Featured Collections Section */}
        <section className="mb-16">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="text-2xl font-light text-nordic-dark dark:text-white">
                Featured Collections
              </h2>
              <p className="text-nordic-muted mt-1 text-sm">
                Curated properties for the discerning eye.
              </p>
            </div>
            <a
              href="#"
              className="hidden sm:flex items-center gap-1 text-sm font-medium text-mosque hover:opacity-70 transition-opacity"
            >
              View all <span className="material-icons text-sm">arrow_forward</span>
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {featuredCollections.map((collection) => (
              <CollectionCard key={collection.id} collection={collection} />
            ))}
          </div>
        </section>

        {/* New in Market Section */}
        <section>
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="text-2xl font-light text-nordic-dark dark:text-white">
                New in Market
              </h2>
              <p className="text-nordic-muted mt-1 text-sm">
                Fresh opportunities added this week ({filteredProperties.length} available).
              </p>
            </div>
            <div className="hidden md:flex bg-white dark:bg-white/5 p-1 rounded-lg">
              <button
                type="button"
                onClick={() => {
                  setMarketTab('All');
                  setVisibleCount(8);
                }}
                className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all cursor-pointer ${
                  marketTab === 'All'
                    ? 'bg-nordic-dark text-white shadow-sm'
                    : 'text-nordic-muted hover:text-nordic-dark dark:hover:text-white'
                }`}
              >
                All
              </button>
              <button
                type="button"
                onClick={() => {
                  setMarketTab('Buy');
                  setVisibleCount(8);
                }}
                className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all cursor-pointer ${
                  marketTab === 'Buy'
                    ? 'bg-nordic-dark text-white shadow-sm'
                    : 'text-nordic-muted hover:text-nordic-dark dark:hover:text-white'
                }`}
              >
                Buy
              </button>
              <button
                type="button"
                onClick={() => {
                  setMarketTab('Rent');
                  setVisibleCount(8);
                }}
                className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all cursor-pointer ${
                  marketTab === 'Rent'
                    ? 'bg-nordic-dark text-white shadow-sm'
                    : 'text-nordic-muted hover:text-nordic-dark dark:hover:text-white'
                }`}
              >
                Rent
              </button>
            </div>
          </div>

          {filteredProperties.length === 0 ? (
            <div className="text-center py-12 bg-white dark:bg-white/5 rounded-xl">
              <p className="text-nordic-muted text-base">
                No properties found matching your search or filters.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('All');
                  setMarketTab('All');
                  setSearchQuery('');
                  setVisibleCount(8);
                }}
                className="mt-4 px-4 py-2 bg-mosque text-white text-sm font-medium rounded-lg hover:bg-mosque/90 transition-colors cursor-pointer"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProperties.slice(0, visibleCount).map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>
          )}

          {hasMoreProperties && (
            <div className="mt-12 text-center">
              <button
                type="button"
                onClick={handleLoadMore}
                disabled={isLoadingMore}
                className="px-8 py-3 bg-white dark:bg-white/5 border border-nordic-dark/10 dark:border-white/10 hover:border-mosque hover:text-mosque text-nordic-dark dark:text-white font-medium rounded-lg transition-all hover:shadow-md cursor-pointer disabled:opacity-50"
              >
                {isLoadingMore ? 'Loading...' : 'Load more properties'}
              </button>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
