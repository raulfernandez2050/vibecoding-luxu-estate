import { getPropertyById } from '@/lib/queries/properties';
import PropertyForm from '../../PropertyForm';
import { notFound } from 'next/navigation';

export const dynamic = 'force-dynamic';

interface EditPropertyPageProps {
  params: Promise<{ id: string }>;
}

export default async function EditPropertyPage({ params }: EditPropertyPageProps) {
  const { id } = await params;
  const property = await getPropertyById(id);

  if (!property) {
    notFound();
  }

  return <PropertyForm initialProperty={property} />;
}
