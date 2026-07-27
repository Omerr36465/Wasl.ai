import { NextRequest, NextResponse } from 'next/server';
import { estimateQuotation, finalizeQuotation, requireIntegrationAuth } from '@/lib/invoice-system';

export const runtime = 'nodejs';

export async function POST(req: NextRequest) {
  if (!requireIntegrationAuth(req)) {
    return NextResponse.json({ error: 'Unauthorized', hint: 'Send x-wasltech-api-key or Authorization: Bearer <key>.' }, { status: 401 });
  }

  try {
    const body = await req.json().catch(() => ({}));
    const estimate = await estimateQuotation(body);
    if (estimate.shouldAskMore) {
      return NextResponse.json({ ok: true, stage: 'clarify', ...estimate });
    }
    const finalized = estimate.draft ? await finalizeQuotation(estimate.draft, req) : null;
    return NextResponse.json({ ok: true, stage: 'finalized', ...estimate, finalized });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to run sales agent';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
