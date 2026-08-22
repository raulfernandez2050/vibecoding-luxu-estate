import { supabase } from '@/lib/supabase';
import { newProperties, featuredCollections as mockFeaturedCollections } from '@/app/data/mockProperties';

export interface Property {
  id: string;
  title: string;
  location: string;
  price: string;
  period: string | null;
  type: 'FOR SALE' | 'FOR RENT';
  category: 'buy' | 'rent';
  property_type: 'House' | 'Apartment' | 'Villa' | 'Penthouse' | 'Commercial';
  beds: number;
  baths: number;
  area: string;
  images: string[];
  alt: string;
  is_featured: boolean;
  is_active?: boolean;
  badge: string | null;
  created_at: string;
  // Detail-page fields
  slug: string | null;
  description: string | null;
  amenities: string[] | null;
  garage: number | null;
  latitude: number | null;
  longitude: number | null;
  agent_name: string | null;
  agent_title: string | null;
  agent_avatar: string | null;
  year_built?: number | null;
}

export interface GetPropertiesParams {
  page?: number;
  pageSize?: number;
  marketTab?: 'All' | 'Buy' | 'Rent';
  propertyType?: string;
  searchQuery?: string;
  location?: string;
  minPrice?: number;
  maxPrice?: number;
  minBeds?: number;
  minBaths?: number;
  amenities?: string[];
}

export interface GetPropertiesResult {
  properties: Property[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

function parsePriceToNumber(priceStr: string): number {
  if (!priceStr) return 0;
  const numeric = priceStr.replace(/[^0-9.]/g, '');
  return parseFloat(numeric) || 0;
}

export async function getProperties({
  page = 1,
  pageSize = 8,
  marketTab = 'All',
  propertyType = 'All',
  searchQuery = '',
  location = '',
  minPrice,
  maxPrice,
  minBeds,
  minBaths,
  amenities,
}: GetPropertiesParams): Promise<GetPropertiesResult> {
  const from = (page - 1) * pageSize;
  const to = from + pageSize - 1;

  let query = supabase
    .from('properties')
    .select('*', { count: 'exact' })
    .eq('is_featured', false)
    .eq('is_active', true)
    .order('created_at', { ascending: false })
    .range(from, to);

  if (marketTab === 'Buy') {
    query = query.eq('category', 'buy');
  } else if (marketTab === 'Rent') {
    query = query.eq('category', 'rent');
  }

  if (propertyType && propertyType !== 'All' && propertyType !== 'Any Type') {
    query = query.ilike('property_type', propertyType);
  }

  if (searchQuery.trim()) {
    const q = searchQuery.trim();
    // ilike is case-insensitive in PostgreSQL — search title first, then location as fallback
    query = query.or(`title.ilike.%${q}%,location.ilike.%${q}%`);
  }

  if (location.trim()) {
    query = query.ilike('location', `%${location.trim()}%`);
  }

  if (minBeds) {
    query = query.gte('beds', minBeds);
  }

  if (minBaths) {
    query = query.gte('baths', minBaths);
  }

  const { data, error, count } = await query;

  // Fallback to local mockProperties if Supabase has 0 rows or errors
  if (error || !data || data.length === 0) {
    let filtered = newProperties.filter((p) => !(p.is_featured ?? false));

    if (marketTab === 'Buy') {
      filtered = filtered.filter((p) => p.category === 'buy');
    } else if (marketTab === 'Rent') {
      filtered = filtered.filter((p) => p.category === 'rent');
    }

    if (propertyType && propertyType !== 'All' && propertyType !== 'Any Type') {
      filtered = filtered.filter(
        (p) => p.propertyType.toLowerCase() === propertyType.toLowerCase()
      );
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      // Title-first search: exact partial match on title (case-insensitive), with location as secondary
      filtered = filtered.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.location.toLowerCase().includes(q)
      );
    }

    if (location.trim()) {
      const loc = location.toLowerCase().trim();
      filtered = filtered.filter((p) => p.location.toLowerCase().includes(loc));
    }

    if (minBeds && minBeds > 0) {
      filtered = filtered.filter((p) => p.beds >= minBeds);
    }

    if (minBaths && minBaths > 0) {
      filtered = filtered.filter((p) => p.baths >= minBaths);
    }

    if (minPrice && minPrice > 0) {
      filtered = filtered.filter((p) => parsePriceToNumber(p.price) >= minPrice);
    }

    if (maxPrice && maxPrice > 0) {
      filtered = filtered.filter((p) => parsePriceToNumber(p.price) <= maxPrice);
    }

    const total = filtered.length;
    const totalPages = Math.ceil(total / pageSize) || 1;
    const paginated = filtered.slice(from, from + pageSize);

    const properties: Property[] = paginated.map((mock) => ({
      id: mock.id,
      title: mock.title,
      location: mock.location,
      price: mock.price,
      period: mock.period ?? null,
      type: mock.type,
      category: mock.category,
      property_type: mock.propertyType,
      beds: mock.beds,
      baths: mock.baths,
      area: mock.area,
      images: mock.images,
      alt: mock.alt,
      is_featured: mock.is_featured ?? false,
      badge: null,
      created_at: new Date().toISOString(),
      slug: mock.slug ?? mock.id,
      description: null,
      amenities: null,
      garage: null,
      latitude: null,
      longitude: null,
      agent_name: null,
      agent_title: null,
      agent_avatar: null,
    }));

    return {
      properties,
      total,
      page,
      pageSize,
      totalPages,
    };
  }

  const total = count ?? 0;
  const totalPages = Math.ceil(total / pageSize);

  return {
    properties: (data as Property[]) ?? [],
    total,
    page,
    pageSize,
    totalPages,
  };
}

export async function getFeaturedCollections(): Promise<Property[]> {
  const { data, error } = await supabase
    .from('properties')
    .select('*')
    .eq('is_featured', true)
    .eq('is_active', true)
    .order('created_at', { ascending: false })
    .limit(2);

  if (error || !data || data.length === 0) {
    const featuredMocks = newProperties.filter((p) => p.is_featured);
    if (featuredMocks.length > 0) {
      return featuredMocks.slice(0, 2).map((mock) => ({
        id: mock.id,
        title: mock.title,
        location: mock.location,
        price: mock.price,
        period: mock.period ?? null,
        type: mock.type,
        category: mock.category,
        property_type: mock.propertyType,
        beds: mock.beds,
        baths: mock.baths,
        area: mock.area,
        images: mock.images,
        alt: mock.alt,
        is_featured: true,
        badge: 'FEATURED',
        created_at: new Date().toISOString(),
        slug: mock.slug ?? mock.id,
        description: null,
        amenities: null,
        garage: null,
        latitude: null,
        longitude: null,
        agent_name: null,
        agent_title: null,
        agent_avatar: null,
      }));
    }

    return mockFeaturedCollections.slice(0, 2).map((col) => ({
      id: col.id,
      title: col.title,
      location: col.location,
      price: col.price,
      period: null,
      type: 'FOR SALE',
      category: 'buy',
      property_type: 'Villa',
      beds: col.beds,
      baths: col.baths,
      area: col.area,
      images: col.images,
      alt: col.alt,
      is_featured: true,
      badge: col.badge,
      created_at: new Date().toISOString(),
      slug: col.slug ?? col.id,
      description: null,
      amenities: null,
      garage: null,
      latitude: null,
      longitude: null,
      agent_name: null,
      agent_title: null,
      agent_avatar: null,
    }));
  }

  return (data as Property[]).slice(0, 2);
}

export async function togglePropertyFeatured(
  id: string,
  isFeatured: boolean
): Promise<boolean> {
  const { error } = await supabase
    .from('properties')
    .update({ is_featured: isFeatured })
    .eq('id', id);

  if (error) {
    console.error('Error updating property featured status:', error);
    return false;
  }

  return true;
}

export async function getPropertyById(id: string): Promise<Property | null> {
  const { data, error } = await supabase
    .from('properties')
    .select('*')
    .eq('id', id)
    .single();

  if (error || !data) {
    // Check mock properties fallback
    const mock = newProperties.find((p) => p.id === id || p.slug === id);
    if (mock) {
      return {
        id: mock.id,
        title: mock.title,
        location: mock.location,
        price: mock.price,
        period: mock.period ?? null,
        type: mock.type,
        category: mock.category,
        property_type: mock.propertyType,
        beds: mock.beds,
        baths: mock.baths,
        area: mock.area,
        images: mock.images,
        alt: mock.alt,
        is_featured: mock.is_featured ?? false,
        badge: null,
        created_at: new Date().toISOString(),
        slug: mock.slug ?? id,
        description: 'Modern property with premium finishes and scenic views.',
        amenities: ['Garden', 'Air Conditioning', 'Smart Home'],
        garage: 1,
        latitude: 55.6761,
        longitude: 12.5683,
        agent_name: 'Elena Fisher',
        agent_title: 'Senior Agent',
        agent_avatar: null,
      };
    }
    return null;
  }

  return data as Property;
}

export async function getPropertyBySlug(slug: string): Promise<Property | null> {
  const { data, error } = await supabase
    .from('properties')
    .select('*')
    .eq('slug', slug)
    .single();

  if (error || !data) {
    // Fallback to mock data if database doesn't have slug or returns error
    const mock = newProperties.find(
      (p) =>
        p.slug === slug ||
        p.id === slug ||
        p.title.toLowerCase().replace(/[^a-z0-9]+/g, '-') === slug
    );
    if (mock) {
      return {
        id: mock.id,
        title: mock.title,
        location: mock.location,
        price: mock.price,
        period: mock.period ?? null,
        type: mock.type,
        category: mock.category,
        property_type: mock.propertyType,
        beds: mock.beds,
        baths: mock.baths,
        area: mock.area,
        images: mock.images,
        alt: mock.alt,
        is_featured: mock.is_featured ?? false,
        badge: null,
        created_at: new Date().toISOString(),
        slug: mock.slug ?? slug,
        description: null,
        amenities: null,
        garage: null,
        latitude: null,
        longitude: null,
        agent_name: null,
        agent_title: null,
        agent_avatar: null,
      };
    }

    const featuredMock = mockFeaturedCollections.find(
      (c) =>
        c.slug === slug ||
        c.id === slug ||
        c.title.toLowerCase().replace(/[^a-z0-9]+/g, '-') === slug
    );
    if (featuredMock) {
      return {
        id: featuredMock.id,
        title: featuredMock.title,
        location: featuredMock.location,
        price: featuredMock.price,
        period: null,
        type: 'FOR SALE',
        category: 'buy',
        property_type: 'Villa',
        beds: featuredMock.beds,
        baths: featuredMock.baths,
        area: featuredMock.area,
        images: featuredMock.images,
        alt: featuredMock.alt,
        is_featured: true,
        badge: featuredMock.badge,
        created_at: new Date().toISOString(),
        slug: featuredMock.slug ?? slug,
        description: null,
        amenities: null,
        garage: null,
        latitude: null,
        longitude: null,
        agent_name: null,
        agent_title: null,
        agent_avatar: null,
      };
    }

    console.error('Error fetching property by slug:', error);
    return null;
  }

  return data as Property;
}

export async function getAllPropertySlugs(): Promise<string[]> {
  const { data, error } = await supabase
    .from('properties')
    .select('slug');

  const dbSlugs = (data ?? []).map((p) => p.slug).filter((s): s is string => !!s);
  const mockSlugs = newProperties.map((p) => p.slug || p.title.toLowerCase().replace(/[^a-z0-9]+/g, '-'));
  const featuredSlugs = mockFeaturedCollections.map((c) => c.slug || c.title.toLowerCase().replace(/[^a-z0-9]+/g, '-'));

  return Array.from(new Set([...dbSlugs, ...mockSlugs, ...featuredSlugs]));
}

/**
 * Upload property image to Supabase storage bucket 'properties'
 */
export async function uploadPropertyImage(file: File): Promise<string | null> {
  try {
    const fileExt = file.name.split('.').pop();
    const fileName = `${Date.now()}-${Math.random().toString(36).substring(2)}.${fileExt}`;
    const filePath = `properties/${fileName}`;

    // Attempt upload to 'properties' bucket
    const { data, error } = await supabase.storage
      .from('properties')
      .upload(filePath, file, { cacheControl: '3600', upsert: true });

    if (error) {
      console.warn('Supabase storage upload fallback activated:', error.message);
      // Fallback: Read file as Data URL (base64) so user experience remains flawless
      return new Promise((resolve) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve(reader.result as string);
        reader.readAsDataURL(file);
      });
    }

    const { data: publicUrlData } = supabase.storage
      .from('properties')
      .getPublicUrl(filePath);

    return publicUrlData.publicUrl;
  } catch (err) {
    console.error('Error in uploadPropertyImage:', err);
    // Data URL fallback
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result as string);
      reader.readAsDataURL(file);
    });
  }
}

/**
 * Sanitizes property payload to only include actual database table columns
 */
function sanitizePropertyPayload(data: Partial<Property>) {
  const allowedKeys: (keyof Property)[] = [
    'id',
    'title',
    'location',
    'price',
    'period',
    'type',
    'category',
    'property_type',
    'beds',
    'baths',
    'area',
    'images',
    'alt',
    'is_featured',
    'is_active',
    'badge',
    'created_at',
    'slug',
    'description',
    'amenities',
    'garage',
    'latitude',
    'longitude',
    'agent_name',
    'agent_title',
    'agent_avatar',
  ];

  const sanitized: Record<string, any> = {};
  for (const key of allowedKeys) {
    if (data[key] !== undefined) {
      sanitized[key] = data[key];
    }
  }
  return sanitized;
}

/**
 * Save new or updated property into database (uses server endpoint for RLS bypass)
 */
export async function saveProperty(propertyData: Partial<Property>): Promise<{ success: boolean; id?: string; error?: string }> {
  try {
    const res = await fetch('/api/admin/properties/save', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(propertyData),
    });

    const result = await res.json();
    if (res.ok && result.success) {
      return { success: true, id: result.id };
    }

    console.warn('Server API save failed, attempting direct Supabase query:', result.error);

    // Fallback: direct browser query
    const payload = sanitizePropertyPayload(propertyData);

    if (payload.id) {
      const { error } = await supabase
        .from('properties')
        .update(payload)
        .eq('id', payload.id);

      if (error) {
        console.error('Error updating property in DB:', error);
        return { success: false, error: error.message };
      }
      return { success: true, id: payload.id };
    } else {
      const id = `prop-${Date.now()}`;
      const slug = payload.title
        ? payload.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
        : `property-${Date.now()}`;

      const newPropertyPayload = {
        id,
        slug,
        created_at: new Date().toISOString(),
        is_featured: false,
        alt: payload.title || 'Luxury Property',
        ...payload,
      };

      const { error } = await supabase
        .from('properties')
        .insert(newPropertyPayload);

      if (error) {
        console.error('Error inserting property into DB:', error);
        return { success: false, error: error.message };
      }
      return { success: true, id };
    }
  } catch (err: any) {
    console.error('Error saving property:', err);
    return { success: false, error: err?.message || 'Failed to save property' };
  }
}

/**
 * Deactivate a property (soft delete) — bypasses RLS via admin API endpoint
 */
export async function deactivateProperty(id: string): Promise<boolean> {
  try {
    const res = await fetch('/api/admin/properties/toggle-active', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, is_active: false }),
    });
    const result = await res.json();
    return res.ok && result.success;
  } catch (err) {
    console.error('Error deactivating property:', err);
    return false;
  }
}

/**
 * Reactivate a previously deactivated property — bypasses RLS via admin API endpoint
 */
export async function reactivateProperty(id: string): Promise<boolean> {
  try {
    const res = await fetch('/api/admin/properties/toggle-active', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, is_active: true }),
    });
    const result = await res.json();
    return res.ok && result.success;
  } catch (err) {
    console.error('Error reactivating property:', err);
    return false;
  }
}
