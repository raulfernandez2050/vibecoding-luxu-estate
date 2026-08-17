import { supabase } from '@/lib/supabase';

export interface Property {
  id: string;
  title: string;
  location: string;
  price: string;
  period: string | null;
  type: 'FOR SALE' | 'FOR RENT';
  category: 'buy' | 'rent';
  property_type: 'House' | 'Apartment' | 'Villa' | 'Penthouse';
  beds: number;
  baths: number;
  area: string;
  images: string[];
  alt: string;
  is_featured: boolean;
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
}

export interface GetPropertiesParams {
  page?: number;
  pageSize?: number;
  marketTab?: 'All' | 'Buy' | 'Rent';
  propertyType?: string;
  searchQuery?: string;
}

export interface GetPropertiesResult {
  properties: Property[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export async function getProperties({
  page = 1,
  pageSize = 8,
  marketTab = 'All',
  propertyType = 'All',
  searchQuery = '',
}: GetPropertiesParams): Promise<GetPropertiesResult> {
  const from = (page - 1) * pageSize;
  const to = from + pageSize - 1;

  let query = supabase
    .from('properties')
    .select('*', { count: 'exact' })
    .eq('is_featured', false)
    .order('created_at', { ascending: true })
    .range(from, to);

  if (marketTab === 'Buy') {
    query = query.eq('category', 'buy');
  } else if (marketTab === 'Rent') {
    query = query.eq('category', 'rent');
  }

  if (propertyType && propertyType !== 'All') {
    query = query.eq('property_type', propertyType);
  }

  if (searchQuery.trim()) {
    query = query.or(
      `title.ilike.%${searchQuery}%,location.ilike.%${searchQuery}%,price.ilike.%${searchQuery}%`
    );
  }

  const { data, error, count } = await query;

  if (error) {
    console.error('Error fetching properties:', error);
    return { properties: [], total: 0, page, pageSize, totalPages: 0 };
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
    .order('created_at', { ascending: true });

  if (error) {
    console.error('Error fetching featured collections:', error);
    return [];
  }

  return (data as Property[]) ?? [];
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

import { newProperties } from '@/app/data/mockProperties';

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

  return Array.from(new Set([...dbSlugs, ...mockSlugs]));
}
