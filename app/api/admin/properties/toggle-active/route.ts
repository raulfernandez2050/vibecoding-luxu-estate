import { NextResponse } from 'next/server';
import { createAdminClient } from '@/lib/supabase-server';

export async function POST(request: Request) {
  try {
    const { id, is_active } = await request.json();

    if (!id || typeof is_active !== 'boolean') {
      return NextResponse.json(
        { error: 'Parámetros inválidos: se requieren id (string) e is_active (boolean)' },
        { status: 400 }
      );
    }

    const supabaseAdmin = createAdminClient();

    const { error } = await supabaseAdmin
      .from('properties')
      .update({ is_active })
      .eq('id', id);

    if (error) {
      console.error('Error updating is_active with Admin Client:', error);
      return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }

    return NextResponse.json({ success: true, id, is_active });
  } catch (err: any) {
    console.error('Unexpected error in toggle-active route:', err);
    return NextResponse.json(
      { success: false, error: err?.message || 'Server error' },
      { status: 500 }
    );
  }
}
