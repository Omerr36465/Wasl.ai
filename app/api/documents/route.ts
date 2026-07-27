import { NextRequest, NextResponse } from 'next/server';
import { readDocuments, requireIntegrationAuth } from '@/lib/invoice-system';

export const runtime = 'nodejs';

export async function GET(req: NextRequest) {
  if (!requireIntegrationAuth(req)) {
    return NextResponse.json({ error: 'Unauthorized', hint: 'Send x-wasltech-api-key or Authorization: Bearer <key>.' }, { status: 401 });
  }
  return NextResponse.json({ documents: readDocuments() });
}
