import { Navbar, Footer } from '@/app/components/layout';
import { HeroSection } from '@/app/components/home';
import { CollectionCard, PropertiesSection } from '@/app/components/properties';
import {
  getProperties,
  getFeaturedCollections,
} from '@/lib/queries/properties';

const PAGE_SIZE = 8;

interface HomeSearchParams {
  page?: string;
  tab?: string;
  type?: string;
  q?: string;
  loc?: string;
  minPrice?: string;
  maxPrice?: string;
  beds?: string;
  baths?: string;
  amenities?: string;
}

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<HomeSearchParams>;
}) {
  const params = await searchParams;

  const page = Math.max(1, parseInt(params.page ?? '1', 10));
  const marketTab = (['Buy', 'Rent'].includes(params.tab ?? '')
    ? params.tab
    : 'All') as 'All' | 'Buy' | 'Rent';
  const propertyType = params.type ?? 'All';
  const searchQuery = params.q ?? '';
  const location = params.loc ?? '';
  const minPrice = params.minPrice ? parseInt(params.minPrice, 10) : undefined;
  const maxPrice = params.maxPrice ? parseInt(params.maxPrice, 10) : undefined;
  const minBeds = params.beds ? parseInt(params.beds, 10) : undefined;
  const minBaths = params.baths ? parseInt(params.baths, 10) : undefined;
  const amenities = params.amenities ? params.amenities.split(',') : undefined;

  const [{ properties, total, totalPages }, featuredCollections] =
    await Promise.all([
      getProperties({
        page,
        pageSize: PAGE_SIZE,
        marketTab,
        propertyType,
        searchQuery,
        location,
        minPrice,
        maxPrice,
        minBeds,
        minBaths,
        amenities,
      }),
      getFeaturedCollections(),
    ]);

  const hasActiveFilter = Boolean(

    searchQuery.trim() ||
    location.trim() ||
    (propertyType && propertyType !== 'All') ||
    (marketTab && marketTab !== 'All') ||
    minPrice ||
    maxPrice ||
    minBeds ||
    minBaths ||
    (amenities && amenities.length > 0) ||
    page > 1
  );

  const displayedFeatured = featuredCollections.slice(0, 2);

  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark text-nordic-dark dark:text-white selection:bg-mosque selection:text-white">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <HeroSection />

        {/* Featured Collections Section — Hidden when filters or search are applied */}
        {!hasActiveFilter && (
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
                View all{' '}
                <span className="material-icons text-sm">arrow_forward</span>
              </a>
            </div>

            {displayedFeatured.length === 0 ? (
              <div className="p-8 text-center bg-white dark:bg-white/5 rounded-2xl border border-dashed border-nordic-dark/10 dark:border-white/10">
                <span className="material-icons text-3xl text-amber-500 mb-2 block">
                  star_outline
                </span>
                <p className="text-nordic-dark dark:text-white font-medium text-sm">
                  No featured properties assigned yet.
                </p>
                <p className="text-nordic-muted text-xs mt-1">
                  Click the star icon on any property below to feature it here!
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
                      badge: collection.badge ?? 'FEATURED',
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
        )}


        {/* New in Market — Server Paginated */}
        <PropertiesSection
          initialProperties={properties}
          total={total}
          totalPages={totalPages}
          currentPage={page}
          initialTab={marketTab}
          initialPropertyType={propertyType}
          initialSearch={searchQuery}
        />
      </main>
      <Footer />
    </div>
  );
}
