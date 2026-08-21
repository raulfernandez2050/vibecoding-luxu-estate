'use server';

import { updateUserRole as updateRoleInDb } from '@/lib/queries/users';
import { revalidatePath } from 'next/cache';

export async function updateUserRoleAction(userId: string, newRole: 'admin' | 'agent' | 'user') {
  const success = await updateRoleInDb(userId, newRole);
  if (success) {
    revalidatePath('/admin/users');
  }
  return success;
}
