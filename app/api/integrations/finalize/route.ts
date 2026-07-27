import { NextRequest, NextResponse } from 'next/server';
import { finalizeQuotation, requireIntegrationAuth } from '@/lib/invoice-system';

export const runtime = 'nodejs';

export async function POST(req: NextRequest) {
  if (!requireIntegrationAuth(req)) {
    return NextResponse.json({ error: 'Unauthorized', hint: 'Send x-wasltech-api-key or Authorization: Bearer <key>.' }, { status: 401 });
  }

  try {
    const body = await req.json().catch(() => ({}));
    const estimate = await import('@/lib/invoice-system').then(m => m.estimateQuotation(body));
    if (estimate.shouldAskMore) {
      return NextResponse.json({ ...estimate, finalized: false, message: 'More information is required before finalizing.' });
    }
    const result = await finalizeQuotation(estimate.draft || body, req);
    return NextResponse.json(result);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to finalize document';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
