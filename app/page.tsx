'use client';

import { useState, useMemo } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import CollectionCard from './components/CollectionCard';
import PropertyCard from './components/PropertyCard';
import { featuredCollections, newProperties, Property } from './data/mockProperties';

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [marketTab, setMarketTab] = useState<'All' | 'Buy' | 'Rent'>('All');
  const [visibleCount, setVisibleCount] = useState<number>(6);
  const [isLoadingMore, setIsLoadingMore] = useState<boolean>(false);
  const [extraProperties, setExtraProperties] = useState<Property[]>([]);

  // Combined properties (initial + extra loaded properties)
  const allPropertiesList = useMemo(() => {
    return [...newProperties, ...extraProperties];
  }, [extraProperties]);

  // Filter properties based on Hero category filter, Market tab filter, and search query
  const filteredProperties = useMemo(() => {
    return allPropertiesList.filter((property) => {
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
  }, [allPropertiesList, selectedCategory, marketTab, searchQuery]);

  const handleLoadMore = () => {
    setIsLoadingMore(true);
    setTimeout(() => {
      // Simulate loading more properties dynamically
      const newItems: Property[] = [
        {
          id: `prop-extra-${Date.now()}-1`,
          title: 'Sunset Coast Haven',
          location: '777 Beach Blvd, Malibu',
          price: '$1,950,000',
          type: 'FOR SALE',
          category: 'buy',
          propertyType: 'Villa',
          beds: 4,
          baths: 3.5,
          area: '260m²',
          image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCra-FKp81t0_OM8bWD55m2o9OOSnR_v7D0UilyExMImxyIcr9tIMZ2Py3HcC0ra_MtSsBkduMcwxUNKI9_iSXFFr_YRON1SF9hNM3fcYy-uG7N7uusL0Z367WINi1V7_GwfNQx-gsbUqLtzVi4ivFyqFQGb4qBs79bALeSFb6i3_ZnJnI1VVrN-VeZYHjfYyQI5C6zy90N3uxWZpwzIBhNoUDKKQjQ8EOEYPoyPTzhnh6b6AS3dkkFJ8t4xSDC6qjhMrQUoUPnAeM',
          alt: 'Luxury coastal villa',
        },
        {
          id: `prop-extra-${Date.now()}-2`,
          title: 'Downtown Skyline Penthouse',
          location: '888 Tower Way, New York',
          price: '$6,800',
          period: '/mo',
          type: 'FOR RENT',
          category: 'rent',
          propertyType: 'Penthouse',
          beds: 2,
          baths: 2,
          area: '140m²',
          image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBGq4Phm0uDzCnjHAsnWpYTBVpOds_M6iOsJuRQQA5eUZHkztGgtc7eh_OE6wBeyW1-iZh7yyhROnvvmqkAZ9tyAWFGXk0FG52zU4kZ_EDLA0U0cRszy7byNXTeWe0_hS53SYmtCTEV8Y1AM-WxiIC38UMa15QwFDjXtCGQOxoh35K0Ol_70vfsxm0VqDbaWkr8tcEbLTLy0NXH_GcpGK4lAXizgxYOIlFWGyau-4OIfPZRpjCBDbz_qu3VlN201UUJGiuM9ajVd-U',
          alt: 'Skyline Penthouse view',
        },
      ];
      setExtraProperties((prev) => [...prev, ...newItems]);
      setIsLoadingMore(false);
    }, 600);
  };

  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark text-nordic-dark dark:text-white selection:bg-mosque selection:text-white">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <HeroSection
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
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
                Fresh opportunities added this week.
              </p>
            </div>
            <div className="hidden md:flex bg-white dark:bg-white/5 p-1 rounded-lg">
              <button
                type="button"
                onClick={() => setMarketTab('All')}
                className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all cursor-pointer ${marketTab === 'All'
                    ? 'bg-nordic-dark text-white shadow-sm'
                    : 'text-nordic-muted hover:text-nordic-dark dark:hover:text-white'
                  }`}
              >
                All
              </button>
              <button
                type="button"
                onClick={() => setMarketTab('Buy')}
                className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all cursor-pointer ${marketTab === 'Buy'
                    ? 'bg-nordic-dark text-white shadow-sm'
                    : 'text-nordic-muted hover:text-nordic-dark dark:hover:text-white'
                  }`}
              >
                Buy
              </button>
              <button
                type="button"
                onClick={() => setMarketTab('Rent')}
                className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all cursor-pointer ${marketTab === 'Rent'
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
        </section>
      </main>
    </div>
  );
}
