import { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { Navbar, Footer } from '@/app/components/layout';
import { PropertyGallery, MortgageCalculator, PropertyMap } from '@/app/components/properties';
import { getPropertyBySlug, getAllPropertySlugs } from '@/lib/queries/properties';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = true;

export async function generateStaticParams() {
  const slugs = await getAllPropertySlugs();
  return slugs.map((slug) => ({ slug }));
}

// Generate dynamic metadata for SEO
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const property = await getPropertyBySlug(slug);

  if (!property) {
    return {
      title: 'Property Not Found - Luxe Estate',
      description: 'The requested property could not be found.',
    };
  }

  const images = property.images && property.images.length > 0 ? property.images : [];

  return {
    title: `${property.title} | ${property.location} - Luxe Estate`,
    description:
      property.description ??
      `Explore ${property.title} located in ${property.location}. View details, images, amenities, location map, and estimate mortgage payment.`,
    openGraph: {
      title: `${property.title} - Luxe Estate`,
      description: property.description ?? `Premium property in ${property.location}`,
      images: images.map((url) => ({ url })),
      type: 'website',
    },
  };
}

export default async function PropertyDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const property = await getPropertyBySlug(slug);

  if (!property) {
    notFound();
  }

  // Set default values for detailed page elements
  const images = property.images && property.images.length > 0 ? property.images : [];
  const amenitiesList =
    property.amenities && property.amenities.length > 0
      ? property.amenities
      : [
          'Smart Home System',
          'Swimming Pool',
          'Central Heating & Cooling',
          'Electric Vehicle Charging',
          'Private Gym',
          'Wine Cellar',
        ];
  const garageVal = property.garage ?? 2;
  const latVal = property.latitude ?? 37.4419;
  const lngVal = property.longitude ?? -122.143;
  const agentNameVal = property.agent_name ?? 'Sarah Jenkins';
  const agentTitleVal = property.agent_title ?? 'Top Rated Agent';
  const agentAvatarVal =
    property.agent_avatar ??
    'https://lh3.googleusercontent.com/aida-public/AB6AXuD4TxUmdQRb2VMjuaNxLEwLorv_dgHzoET2_wL5toSvew6nhtziaR3DX-U69DBN7J74yO6oKokpw8tqEFutJf13MeXghCy7FwZuAxnoJel6FYcKeCRUVinpZtrNnkZvXd-MY5_2MAtRD7JP5BieHixfCaeAPW04jm-y-nvF3HIrwcZ_HRDk_MrNP5WiPV3u9zNrEgM-SQoWGh4xLVSV444aZAbVl03mjjsW5WBpIeodCyqJxprTDp6Q157D06VxcdUSCf-l9UKQT-w';

  // Schema.org structured data (JSON-LD) for rich Google search snippets
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'RealEstateListing',
    'name': property.title,
    'description': property.description ?? `Premium property for sale in ${property.location}`,
    'url': `https://luxeestate.com/properties/${property.slug}`,
    'image': images,
    'address': {
      '@type': 'PostalAddress',
      'streetAddress': property.location,
    },
    'offers': {
      '@type': 'Offer',
      'price': property.price.replace(/[$,]/g, ''),
      'priceCurrency': 'USD',
    },
  };

  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark text-nordic-dark dark:text-white selection:bg-mosque/20">
      {/* Schema.org Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Dynamic Grid Layout matching code.html */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-8">
          
          {/* LEFT COLUMN: Gallery & Main Photo Carousel */}
          <div className="lg:col-span-8 space-y-4">
            <PropertyGallery images={images} alt={property.title} />
          </div>

          {/* RIGHT COLUMN: Sticky Info & Actions Card */}
          <div className="lg:col-span-4 relative">
            <div className="sticky top-28 space-y-6">
              
              {/* Core Property Actions Panel */}
              <div className="bg-white dark:bg-white/5 p-6 rounded-xl shadow-card border border-mosque/5 dark:border-white/10">
                <div className="mb-4">
                  <h1 className="text-4xl font-display font-light text-nordic-dark dark:text-white mb-2">
                    {property.price}
                  </h1>
                  <p className="text-nordic-muted font-medium flex items-center gap-1">
                    <span className="material-icons text-mosque dark:text-primary text-sm">location_on</span>
                    {property.location}
                  </p>
                </div>
                
                <div className="h-px bg-nordic-dark/5 dark:bg-white/10 my-6"></div>

                {/* Agent Detail Card */}
                <div className="flex items-center gap-4 mb-6">
                  <div className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-white dark:border-white/20 shadow-sm flex-shrink-0">
                    <Image
                      alt={agentNameVal}
                      src={agentAvatarVal}
                      fill
                      sizes="56px"
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="font-semibold text-nordic-dark dark:text-white">{agentNameVal}</h3>
                    <div className="flex items-center gap-1 text-xs text-mosque dark:text-primary font-medium mt-0.5">
                      <span className="material-icons text-[14px]">star</span>
                      <span>{agentTitleVal}</span>
                    </div>
                  </div>
                  <div className="ml-auto flex gap-2">
                    <a
                      href={`mailto:contact@luxeestate.com?subject=Inquiry about ${encodeURIComponent(property.title)}`}
                      className="p-2.5 rounded-full bg-mosque/10 text-mosque hover:bg-mosque hover:text-white dark:text-primary dark:hover:text-white dark:hover:bg-mosque transition-colors flex items-center justify-center"
                      title="Email Agent"
                    >
                      <span className="material-icons text-sm">chat</span>
                    </a>
                    <a
                      href="tel:+15550199"
                      className="p-2.5 rounded-full bg-mosque/10 text-mosque hover:bg-mosque hover:text-white dark:text-primary dark:hover:text-white dark:hover:bg-mosque transition-colors flex items-center justify-center"
                      title="Call Agent"
                    >
                      <span className="material-icons text-sm">call</span>
                    </a>
                  </div>
                </div>

                {/* Call To Action buttons */}
                <div className="space-y-3">
                  <button className="w-full bg-mosque hover:bg-mosque/90 text-white py-4 px-6 rounded-lg font-medium transition-all shadow-lg shadow-mosque/20 flex items-center justify-center gap-2 group cursor-pointer">
                    <span className="material-icons text-xl group-hover:scale-110 transition-transform">calendar_today</span>
                    Schedule Visit
                  </button>
                  <button className="w-full bg-transparent border border-nordic-dark/10 dark:border-white/20 hover:border-mosque dark:hover:border-primary text-nordic-dark/80 dark:text-white/80 hover:text-mosque dark:hover:text-primary py-4 px-6 rounded-lg font-medium transition-all flex items-center justify-center gap-2 cursor-pointer">
                    <span className="material-icons text-xl">mail_outline</span>
                    Contact Agent
                  </button>
                </div>
              </div>

              {/* Map Location Card */}
              <div className="bg-white dark:bg-white/5 p-2 rounded-xl shadow-card border border-mosque/5 dark:border-white/10">
                <div className="w-full h-[260px] rounded-lg overflow-hidden">
                  <PropertyMap
                    latitude={latVal}
                    longitude={lngVal}
                    title={property.title}
                    location={property.location}
                  />
                </div>
              </div>

            </div>
          </div>

          {/* LOWER LEFT COLUMN: Detailed Features, Description, Amenities, Mortgage */}
          <div className="lg:col-span-8 lg:row-start-2 -mt-8 space-y-8">
            
            {/* Features Stats List */}
            <div className="bg-white dark:bg-white/5 p-8 rounded-xl shadow-card border border-mosque/5 dark:border-white/10">
              <h2 className="text-lg font-semibold mb-6 text-nordic-dark dark:text-white">Property Features</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div className="flex flex-col items-center justify-center p-4 bg-mosque/5 dark:bg-white/5 rounded-lg border border-mosque/10 dark:border-white/10">
                  <span className="material-icons text-mosque dark:text-primary text-2xl mb-2">square_foot</span>
                  <span className="text-xl font-bold text-nordic-dark dark:text-white">{property.area}</span>
                  <span className="text-[10px] uppercase tracking-wider text-nordic-muted font-semibold mt-1">Area</span>
                </div>
                <div className="flex flex-col items-center justify-center p-4 bg-mosque/5 dark:bg-white/5 rounded-lg border border-mosque/10 dark:border-white/10">
                  <span className="material-icons text-mosque dark:text-primary text-2xl mb-2">bed</span>
                  <span className="text-xl font-bold text-nordic-dark dark:text-white">{property.beds}</span>
                  <span className="text-[10px] uppercase tracking-wider text-nordic-muted font-semibold mt-1">Bedrooms</span>
                </div>
                <div className="flex flex-col items-center justify-center p-4 bg-mosque/5 dark:bg-white/5 rounded-lg border border-mosque/10 dark:border-white/10">
                  <span className="material-icons text-mosque dark:text-primary text-2xl mb-2">shower</span>
                  <span className="text-xl font-bold text-nordic-dark dark:text-white">{property.baths}</span>
                  <span className="text-[10px] uppercase tracking-wider text-nordic-muted font-semibold mt-1">Bathrooms</span>
                </div>
                <div className="flex flex-col items-center justify-center p-4 bg-mosque/5 dark:bg-white/5 rounded-lg border border-mosque/10 dark:border-white/10">
                  <span className="material-icons text-mosque dark:text-primary text-2xl mb-2">directions_car</span>
                  <span className="text-xl font-bold text-nordic-dark dark:text-white">{garageVal}</span>
                  <span className="text-[10px] uppercase tracking-wider text-nordic-muted font-semibold mt-1">Garage</span>
                </div>
              </div>
            </div>

            {/* Description Text */}
            <div className="bg-white dark:bg-white/5 p-8 rounded-xl shadow-card border border-mosque/5 dark:border-white/10">
              <h2 className="text-lg font-semibold mb-4 text-nordic-dark dark:text-white">About this home</h2>
              <div className="prose prose-slate max-w-none text-nordic-muted leading-relaxed text-sm">
                <p className="mb-4">
                  {property.description ??
                    'Experience modern luxury in this architecturally stunning home. Designed with an emphasis on indoor-outdoor living, the residence features floor-to-ceiling glass walls that flood the interiors with natural light. The open-concept kitchen is equipped with top-of-the-line appliances and custom cabinetry, perfect for culinary enthusiasts.'}
                </p>
                <p>
                  Retreat to the primary suite, a sanctuary of relaxation with a spa-inspired bath, generous walk-in closet, and private balcony overlooking pristine surrounding views.
                </p>
              </div>
            </div>

            {/* Amenities Grid */}
            <div className="bg-white dark:bg-white/5 p-8 rounded-xl shadow-card border border-mosque/5 dark:border-white/10">
              <h2 className="text-lg font-semibold mb-6 text-nordic-dark dark:text-white">Amenities</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8">
                {amenitiesList.map((amenity, index) => (
                  <div key={index} className="flex items-center gap-3 text-nordic-muted text-sm">
                    <span className="material-icons text-mosque dark:text-primary text-sm flex-shrink-0">check_circle</span>
                    <span>{amenity}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Interactive Mortgage Calculator Component */}
            <MortgageCalculator priceStr={property.price} />

          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
