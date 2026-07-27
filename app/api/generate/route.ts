import { NextRequest, NextResponse } from 'next/server';
import { decodeDownloadToken, renderPdfBuffer, requireIntegrationAuth } from '@/lib/invoice-system';

export const runtime = 'nodejs';

export async function POST(req: NextRequest) {
  if (!requireIntegrationAuth(req)) {
    return NextResponse.json({ error: 'Unauthorized', hint: 'Send x-wasltech-api-key or Authorization: Bearer <key>.' }, { status: 401 });
  }

  try {
    const body = await req.json().catch(() => ({}));
    const document = body?.document || body?.draft || body;
    const pdfBuffer = renderPdfBuffer(document);
    const filename = `${String(document?.docType || 'quotation')}-${String(document?.quotationNo || document?.draftId || 'doc')}.pdf`;
    return new NextResponse(pdfBuffer, {
      status: 200,
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="${filename}"`,
      },
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to generate preview';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
