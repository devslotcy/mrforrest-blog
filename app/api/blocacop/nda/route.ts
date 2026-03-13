/**
 * BLOCACOP NDA API
 * Generates NDA from template, sends via email, logs audit event.
 */

import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import { createNda, markNdaSent, logAuditEvent } from '@/lib/blocacop-storage';
import { generateNdaContent } from '@/lib/nda-template';
import nodemailer from 'nodemailer';
import type { NdaType } from '@/lib/types';

export async function POST(request: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const {
      assetId,
      ndaType,
      jurisdiction,
      disclosingParty,
      receivingParty,
      receivingEmail,
      purpose,
    } = body;

    if (!ndaType) return NextResponse.json({ error: 'ndaType is required' }, { status: 400 });
    if (!jurisdiction) return NextResponse.json({ error: 'jurisdiction is required' }, { status: 400 });
    if (!disclosingParty) return NextResponse.json({ error: 'disclosingParty is required' }, { status: 400 });
    if (!receivingParty) return NextResponse.json({ error: 'receivingParty is required' }, { status: 400 });
    if (!receivingEmail) return NextResponse.json({ error: 'receivingEmail is required' }, { status: 400 });
    if (!purpose) return NextResponse.json({ error: 'purpose is required' }, { status: 400 });

    const ndaContent = generateNdaContent({
      ndaType: ndaType as NdaType,
      jurisdiction,
      disclosingParty,
      receivingParty,
      purpose,
      date: new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }),
    });

    const nda = await createNda({
      assetId: assetId || undefined,
      ndaType: ndaType as NdaType,
      jurisdiction,
      disclosingParty,
      receivingParty,
      receivingEmail,
      purpose,
      ndaContent,
    });

    // Send email with NDA link
    const baseUrl = process.env.NEXTAUTH_URL || 'http://localhost:3000';
    const ndaUrl = `${baseUrl}/nda/${nda.token}`;

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT) || 587,
      secure: process.env.SMTP_SECURE === 'true',
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    await transporter.sendMail({
      from: `"${disclosingParty}" <${process.env.SMTP_FROM || process.env.SMTP_USER}>`,
      to: receivingEmail,
      subject: `Non-Disclosure Agreement from ${disclosingParty}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2>Non-Disclosure Agreement</h2>
          <p>Dear ${receivingParty},</p>
          <p>${disclosingParty} has sent you a Non-Disclosure Agreement for your review and signature.</p>
          <p><strong>Purpose:</strong> ${purpose}</p>
          <p>Please click the link below to review and sign the NDA:</p>
          <p>
            <a href="${ndaUrl}" style="background: #000; color: #fff; padding: 12px 24px; text-decoration: none; border-radius: 4px; display: inline-block;">
              Review &amp; Sign NDA
            </a>
          </p>
          <p style="color: #666; font-size: 12px;">
            This link is unique to you. Your access will be logged including time and IP address.
          </p>
        </div>
      `,
    });

    await markNdaSent(nda.token);

    await logAuditEvent({
      assetId: assetId || undefined,
      ndaId: nda.id,
      eventType: 'nda_sent',
      actorEmail: session.user?.email || undefined,
      ipAddress: request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || undefined,
      metadata: {
        receivingEmail,
        receivingParty,
        ndaType,
        jurisdiction,
      },
    });

    return NextResponse.json({ nda, ndaUrl });
  } catch (error) {
    console.error('BLOCACOP NDA error:', error);
    return NextResponse.json({ error: 'Failed to create or send NDA' }, { status: 500 });
  }
}
