import { NextResponse } from 'next/server';
import { togglePropertyFeatured } from '@/lib/queries/properties';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { id, is_featured } = body;

    if (!id || typeof is_featured !== 'boolean') {
      return NextResponse.json(
        { error: 'Invalid parameter: id and is_featured boolean required' },
        { status: 400 }
      );
    }

    const success = await togglePropertyFeatured(id, is_featured);

    if (!success) {
      return NextResponse.json(
        { error: 'Failed to update database' },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, id, is_featured });
  } catch (error) {
    return NextResponse.json(
      { error: (error as Error).message },
      { status: 500 }
    );
  }
}
