import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Navbar, Footer } from '@/app/components/layout';
import { PropertyDetailContent } from '@/app/components/properties';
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

  const images = property.images && property.images.length > 0 ? property.images : [];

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
        <PropertyDetailContent property={property} />
      </main>

      <Footer />
    </div>
  );
}
