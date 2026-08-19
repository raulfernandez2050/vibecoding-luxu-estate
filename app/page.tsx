import { Navbar, Footer } from '@/app/components/layout';
import { HeroSection, FeaturedCollectionsSection } from '@/app/components/home';
import { PropertiesSection } from '@/app/components/properties';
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
          <FeaturedCollectionsSection displayedFeatured={displayedFeatured} />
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
