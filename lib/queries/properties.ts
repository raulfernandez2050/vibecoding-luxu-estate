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
  image: string;
  alt: string;
  is_featured: boolean;
  badge: string | null;
  created_at: string;
  // Detail-page fields
  slug: string | null;
  images: string[] | null;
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

export async function getPropertyBySlug(slug: string): Promise<Property | null> {
  const { data, error } = await supabase
    .from('properties')
    .select('*')
    .eq('slug', slug)
    .single();

  if (error) {
    console.error('Error fetching property by slug:', error);
    return null;
  }

  return data as Property;
}
