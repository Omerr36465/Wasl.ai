import { NextRequest, NextResponse } from 'next/server';
import { estimateQuotation, requireIntegrationAuth } from '@/lib/invoice-system';

export const runtime = 'nodejs';

export async function POST(req: NextRequest) {
  if (!requireIntegrationAuth(req)) {
    return NextResponse.json({ error: 'Unauthorized', hint: 'Send x-wasltech-api-key or Authorization: Bearer <key>.' }, { status: 401 });
  }

  try {
    const body = await req.json().catch(() => ({}));
    const result = await estimateQuotation(body);
    return NextResponse.json(result);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to build estimate';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
