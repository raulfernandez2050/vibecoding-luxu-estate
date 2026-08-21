import { createAdminClient } from '@/lib/supabase-server';

export interface AdminUser {
  id: string;
  email: string;
  name: string;
  avatar_url: string | null;
  role: 'admin' | 'agent' | 'user';
  created_at: string;
}

export async function getUsers(): Promise<AdminUser[]> {
  const supabase = createAdminClient();

  // 1. Fetch all users from Auth (requires Service Role)
  const { data: authData, error: authError } = await supabase.auth.admin.listUsers();
  
  if (authError) {
    console.error('Error fetching auth users:', authError);
    return [];
  }

  // 2. Fetch all roles from user_roles
  const { data: rolesData, error: rolesError } = await supabase
    .from('user_roles')
    .select('*');

  if (rolesError) {
    console.error('Error fetching user roles:', rolesError);
  }

  // 3. Map and combine
  const users: AdminUser[] = (authData?.users || []).map((user) => {
    const roleRecord = (rolesData || []).find((r) => r.user_id === user.id);
    const role = roleRecord ? roleRecord.role : 'user';

    const email = user.email || user.user_metadata?.email || 'Sin correo';
    const name = user.user_metadata?.full_name || user.user_metadata?.name || email.split('@')[0] || 'Usuario';
    const avatarUrl = user.user_metadata?.avatar_url || user.user_metadata?.picture || null;

    return {
      id: user.id,
      email,
      name,
      avatar_url: avatarUrl,
      role: role as 'admin' | 'agent' | 'user',
      created_at: user.created_at,
    };
  });

  return users.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
}

export async function updateUserRole(userId: string, newRole: 'admin' | 'agent' | 'user'): Promise<boolean> {
  const supabase = createAdminClient();

  const { error } = await supabase
    .from('user_roles')
    .upsert(
      { user_id: userId, role: newRole, updated_at: new Date().toISOString() },
      { onConflict: 'user_id' }
    );

  if (error) {
    console.error('Error updating user role:', error);
    return false;
  }

  return true;
}
