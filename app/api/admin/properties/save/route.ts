import { NextResponse } from 'next/server';
import { createAdminClient } from '@/lib/supabase-server';

function sanitizePropertyPayload(data: Record<string, any>) {
  const allowedKeys = [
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

export async function POST(request: Request) {
  try {
    const propertyData = await request.json();
    const supabaseAdmin = createAdminClient();
    const payload = sanitizePropertyPayload(propertyData);

    if (payload.id) {
      // Update
      const { error } = await supabaseAdmin
        .from('properties')
        .update(payload)
        .eq('id', payload.id);

      if (error) {
        console.error('API Error updating property with Admin Client:', error);
        return NextResponse.json({ success: false, error: error.message }, { status: 500 });
      }

      return NextResponse.json({ success: true, id: payload.id });
    } else {
      // Create new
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

      const { error } = await supabaseAdmin
        .from('properties')
        .insert(newPropertyPayload);

      if (error) {
        console.error('API Error inserting property with Admin Client:', error);
        return NextResponse.json({ success: false, error: error.message }, { status: 500 });
      }

      return NextResponse.json({ success: true, id });
    }
  } catch (err: any) {
    console.error('Unexpected server error saving property:', err);
    return NextResponse.json(
      { success: false, error: err?.message || 'Server error' },
      { status: 500 }
    );
  }
}
