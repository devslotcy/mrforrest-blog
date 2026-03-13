import { NextRequest, NextResponse } from 'next/server';
import { markNdaSigned, logAuditEvent, getNdaByToken } from '@/lib/blocacop-storage';

export async function POST(request: NextRequest, { params }: { params: { token: string } }) {
  const { token } = params;
  const nda = await getNdaByToken(token);
  if (!nda) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  if (nda.signedAt) return NextResponse.json({ error: 'Already signed' }, { status: 409 });

  const body = await request.json();
  const { signatureName } = body;

  if (!signatureName) return NextResponse.json({ error: 'Signature name is required' }, { status: 400 });

  const ipAddress = request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || undefined;
  const userAgent = request.headers.get('user-agent') || undefined;

  const signatureData = JSON.stringify({
    name: signatureName,
    signedAt: new Date().toISOString(),
    ip: ipAddress,
    userAgent,
  });

  await markNdaSigned(token, signatureData, ipAddress);
  await logAuditEvent({
    ndaId: nda.id,
    assetId: nda.assetId,
    eventType: 'nda_signed',
    ipAddress,
    userAgent,
    metadata: { signatureName, receivingEmail: nda.receivingEmail },
  });

  return NextResponse.json({ ok: true });
}
