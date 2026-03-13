import { NextRequest, NextResponse } from 'next/server';
import { markNdaDownloaded, logAuditEvent, getNdaByToken } from '@/lib/blocacop-storage';

export async function POST(request: NextRequest, { params }: { params: { token: string } }) {
  const { token } = params;
  const nda = await getNdaByToken(token);
  if (!nda) return NextResponse.json({ error: 'Not found' }, { status: 404 });

  const ipAddress = request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || undefined;
  const userAgent = request.headers.get('user-agent') || undefined;

  await markNdaDownloaded(token);
  await logAuditEvent({
    ndaId: nda.id,
    assetId: nda.assetId,
    eventType: 'nda_downloaded',
    ipAddress,
    userAgent,
    metadata: { receivingEmail: nda.receivingEmail },
  });

  return NextResponse.json({ ok: true });
}
