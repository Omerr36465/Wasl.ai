import { NextRequest, NextResponse } from 'next/server';
import { buildQuotationReply, estimateQuotation, finalizeQuotation, isQuotationIntent, sanitizeHistory } from '@/lib/invoice-system';
import type { ChatMessage } from '@/lib/invoice-system';

export const runtime = 'nodejs';

const MODEL = process.env.CF_AI_MODEL || '@cf/meta/llama-3.3-70b-instruct-fp8-fast';

const SYSTEM_PROMPT = [
  'You are the WaslTech website assistant.',
  'Answer in the same language as the user; Arabic is preferred for Arabic input.',
  'Be concise, helpful, and professional.',
  'Focus only on WaslTech services, consulting, websites, AI, cloud, cybersecurity, ERP, networking, and support.',
  'If pricing or availability is unknown, say you will connect the user with the team.',
  'Encourage users to contact WaslTech at info@wasltech.sa or +966 567585892 for official details.',
].join(' ');

async function callCloudflare(message: string, history: ChatMessage[]) {
  const accountId = process.env.CLOUDFLARE_ACCOUNT_ID;
  const apiToken = process.env.CLOUDFLARE_API_TOKEN;

  if (!accountId || !apiToken) {
    return { error: 'Cloudflare configuration is missing.' as const };
  }

  const endpoint = `https://api.cloudflare.com/client/v4/accounts/${accountId}/ai/run/${MODEL}`;

  const cloudflareResponse = await fetch(endpoint, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        ...history,
        { role: 'user', content: message },
      ],
    }),
  });

  const data = await cloudflareResponse.json().catch(() => null);

  if (!cloudflareResponse.ok) {
    const cfMessage = data?.errors?.[0]?.message || data?.error || `Cloudflare request failed with status ${cloudflareResponse.status}.`;
    return { error: cfMessage, details: data, status: cloudflareResponse.status };
  }

  const reply = data?.result?.response ?? data?.result?.text ?? data?.response ?? data?.choices?.[0]?.message?.content;
  if (typeof reply !== 'string' || !reply.trim()) {
    return { error: 'Cloudflare returned an empty response.' as const };
  }

  return { reply: reply.trim() };
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json().catch(() => ({}))) as { message?: unknown; history?: unknown; city?: unknown };
    const message = typeof body?.message === 'string' ? body.message.trim() : '';
    const history = sanitizeHistory(body?.history);

    if (!message) {
      return NextResponse.json({ error: 'Message is required.' }, { status: 400 });
    }

    const userLanguage: 'ar' | 'en' = /[\u0600-\u06FF]/.test(message) ? 'ar' : 'en';
    const wantsQuotation = isQuotationIntent(message);

    if (wantsQuotation) {
      const estimate = await estimateQuotation({
        request: message,
        history,
        city: typeof body?.city === 'string' ? body.city : undefined,
        currency: 'SAR',
        taxRate: 15,
        docType: 'quotation',
      });

      if (estimate.shouldAskMore && estimate.questions?.length) {
        const reply = userLanguage === 'ar'
          ? `أحتاج بعض التفاصيل قبل إعداد العرض:\n${estimate.questions.map((q) => `- ${q}`).join('\n')}`
          : `I need a few details before preparing the quotation:\n${estimate.questions.map((q) => `- ${q}`).join('\n')}`;

        return NextResponse.json({ reply, mode: 'clarification', salesAgent: estimate });
      }

      const finalized = estimate.draft ? await finalizeQuotation(estimate.draft, req) : null;
      return NextResponse.json({
        reply: buildQuotationReply(
          {
            quotationNo: finalized?.quotationNo || estimate.quotationNo,
            total: finalized?.total || estimate.total,
            duration: finalized?.duration || estimate.duration,
            downloadUrl: finalized?.downloadUrl || estimate.downloadUrl,
          },
          userLanguage
        ),
        mode: 'quotation',
        salesAgent: estimate,
        finalized: finalized ?? null,
      });
    }

    const cf = await callCloudflare(message, history);
    if ('error' in cf) {
      return NextResponse.json({ error: cf.error, details: 'details' in cf ? cf.details : undefined }, { status: 'status' in cf && typeof cf.status === 'number' ? cf.status : 500 });
    }

    return NextResponse.json({ reply: cf.reply });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unexpected server error.';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
