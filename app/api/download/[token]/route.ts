import { NextRequest, NextResponse } from 'next/server';
import { decodeDownloadToken, renderPdfBuffer } from '@/lib/invoice-system';

export const runtime = 'nodejs';

export async function GET(_: NextRequest, context: { params: { token: string } }) {
  const { token } = context.params;
  const document = decodeDownloadToken(token);
  if (!document) {
    return NextResponse.json({ error: 'Invalid or expired download token.' }, { status: 400 });
  }

  const pdfBuffer = renderPdfBuffer(document);
  const filename = `${String(document.docType || 'quotation')}-${String(document.quotationNo || document.draftId || 'doc')}.pdf`;
  return new NextResponse(pdfBuffer, {
    status: 200,
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': `attachment; filename="${filename}"`,
      'Cache-Control': 'no-store',
    },
  });
}
