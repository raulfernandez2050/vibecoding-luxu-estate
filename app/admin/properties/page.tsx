import { getProperties, getFeaturedCollections } from '@/lib/queries/properties';
import PropertiesClient from './PropertiesClient';

export const dynamic = 'force-dynamic';

export default async function AdminPropertiesPage() {
  const [{ properties, total }, featuredCollections] = await Promise.all([
    getProperties({ page: 1, pageSize: 100 }),
    getFeaturedCollections(),
  ]);

  // Combine regular and featured properties into a single array
  const allPropsMap = new Map();
  featuredCollections.forEach((p) => allPropsMap.set(p.id, p));
  properties.forEach((p) => allPropsMap.set(p.id, p));
  const allProperties = Array.from(allPropsMap.values());

  return (
    <PropertiesClient
      initialProperties={allProperties}
      totalProperties={Math.max(total, allProperties.length)}
    />
  );
}
