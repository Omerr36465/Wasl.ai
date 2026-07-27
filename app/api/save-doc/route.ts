import { NextRequest, NextResponse } from 'next/server';
import { requireIntegrationAuth, saveDocumentRecord } from '@/lib/invoice-system';

export const runtime = 'nodejs';

export async function POST(req: NextRequest) {
  if (!requireIntegrationAuth(req)) {
    return NextResponse.json({ error: 'Unauthorized', hint: 'Send x-wasltech-api-key or Authorization: Bearer <key>.' }, { status: 401 });
  }

  try {
    const body = await req.json().catch(() => ({}));
    const document = body?.document || body?.draft || body || {};
    const ok = saveDocumentRecord({ ...document, savedAt: new Date().toISOString(), savedBy: 'integration' });
    return NextResponse.json({ ok, document });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to save document';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
