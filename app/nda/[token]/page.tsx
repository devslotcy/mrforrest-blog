/**
 * BLOCACOP NDA Public Page
 * Recipient views and signs the NDA here. Access is tracked.
 */

import { getNdaByToken } from '@/lib/blocacop-storage';
import { notFound } from 'next/navigation';
import NdaViewer from './NdaViewer';

export const dynamic = 'force-dynamic';

export default async function NdaPage({ params }: { params: { token: string } }) {
  const nda = await getNdaByToken(params.token);

  if (!nda) notFound();

  return <NdaViewer nda={nda} />;
}
