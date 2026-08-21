import { getProperties, getFeaturedCollections } from '@/lib/queries/properties';
import Image from 'next/image';

export default async function AdminPropertiesPage() {
  const [{ properties }, featuredCollections] = await Promise.all([
    getProperties({ page: 1, pageSize: 50 }),
    getFeaturedCollections(),
  ]);

  // Combine regular and featured properties, avoid duplicates
  const allPropsMap = new Map();
  featuredCollections.forEach(p => allPropsMap.set(p.id, p));
  properties.forEach(p => allPropsMap.set(p.id, p));
  const allProperties = Array.from(allPropsMap.values());

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-[#1a2d25]">Properties</h1>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100 text-sm text-gray-500 uppercase tracking-wider">
                <th className="px-6 py-4 font-medium">Property</th>
                <th className="px-6 py-4 font-medium">Location</th>
                <th className="px-6 py-4 font-medium">Price</th>
                <th className="px-6 py-4 font-medium">Type</th>
                <th className="px-6 py-4 font-medium text-center">Featured</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {allProperties.map((property) => (
                <tr key={property.id} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-12 relative rounded-lg overflow-hidden bg-gray-100 flex-shrink-0">
                        {property.images?.[0] ? (
                          <Image
                            src={property.images[0]}
                            alt={property.title}
                            fill
                            className="object-cover"
                            sizes="(max-width: 64px) 100vw, 64px"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <span className="material-icons text-gray-400">image</span>
                          </div>
                        )}
                      </div>
                      <div className="font-medium text-[#1a2d25]">{property.title}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-gray-600 text-sm">
                    {property.location}
                  </td>
                  <td className="px-6 py-4 text-[#1a4d3e] font-medium text-sm">
                    {property.price}
                  </td>
                  <td className="px-6 py-4 text-gray-600 text-sm">
                    {property.property_type}
                  </td>
                  <td className="px-6 py-4 text-center">
                    {property.is_featured ? (
                      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-amber-100 text-amber-500">
                        <span className="material-icons text-sm">star</span>
                      </span>
                    ) : (
                      <span className="text-gray-300">-</span>
                    )}
                  </td>
                </tr>
              ))}
              {allProperties.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-6 py-8 text-center text-gray-500">
                    No properties found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
