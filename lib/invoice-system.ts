import crypto from 'crypto';
import fs from 'fs';
import path from 'path';

export type ChatRole = 'system' | 'user' | 'assistant';

export type ChatMessage = {
  role: ChatRole;
  content: string;
};

export type DocumentType = 'quotation' | 'invoice';

export type LineItem = {
  description: string;
  quantity: number;
  unitPrice: number;
  total: number;
};

export type MarketReference = {
  title: string;
  url: string;
  snippet: string;
  priceHint?: number;
};

export type EstimateDraft = {
  draftId: string;
  quotationNo: string;
  docType: DocumentType;
  clientName: string;
  projectTitle: string;
  brief: string;
  marketCity: string;
  currency: string;
  taxRate: number;
  duration: string;
  items: LineItem[];
  subtotal: number;
  taxAmount: number;
  total: number;
  marketSummary: string[];
  marketReferences: MarketReference[];
  notes: string[];
  createdAt: string;
};

export type EstimateResult = {
  shouldAskMore: boolean;
  questions?: string[];
  ready: boolean;
  draftId?: string;
  quotationNo?: string;
  total?: string;
  duration?: string;
  downloadUrl?: string;
  reply?: string;
  message?: string;
  draft?: EstimateDraft;
};

export type FinalizeResult = {
  quotationNo: string;
  total: string;
  duration: string;
  downloadUrl: string;
  pdfUrl: string;
  document: EstimateDraft;
  saved?: boolean;
};

const STORE_DIR = process.env.VERCEL ? '/tmp/wasltech' : path.join(process.cwd(), 'data');
const STORE_FILE = path.join(STORE_DIR, 'documents.json');

const DEFAULT_CURRENCY = 'SAR';
const DEFAULT_TAX_RATE = 15;

const MARKET_SEARCH_ENABLED = String(process.env.MARKET_SEARCH_ENABLED || 'true').toLowerCase() !== 'false';
const MARKET_SEARCH_PROVIDER = (process.env.MARKET_SEARCH_PROVIDER || (process.env.BRAVE_SEARCH_API_KEY ? 'brave' : 'off')).toLowerCase();
const MARKET_SEARCH_COUNTRY = (process.env.MARKET_SEARCH_COUNTRY || 'SA').toUpperCase();
const MARKET_SEARCH_LANG = (process.env.MARKET_SEARCH_LANG || 'ar').toLowerCase();
const MARKET_SEARCH_MAX_CITIES = clampInt(process.env.MARKET_SEARCH_MAX_CITIES, 5, 1, 12);
const MARKET_SEARCH_RESULTS_PER_CITY = clampInt(process.env.MARKET_SEARCH_RESULTS_PER_CITY, 4, 1, 10);
const MARKET_SEARCH_CITIES = parseList(process.env.MARKET_SEARCH_CITIES) || ['Riyadh', 'Jeddah', 'Dammam', 'Khobar', 'Makkah', 'Madinah', 'Abha', 'Tabuk', 'Jazan', 'Taif'];

const SERVICE_KEYWORDS: Array<{ key: string; patterns: RegExp[]; base: number; duration: string }> = [
  { key: 'ai_assistant', patterns: [/\b(ai|assistant|chatbot|مساعد|ذكاء)\b/i], base: 15000, duration: '10-15 days' },
  { key: 'ecommerce', patterns: [/e-?commerce|متجر|سلة|shop/i], base: 12000, duration: '12-18 days' },
  { key: 'mobile_app', patterns: [/mobile app|android|ios|تطبيق/i], base: 18000, duration: '15-25 days' },
  { key: 'erp', patterns: [/erp|نظام موارد|محاسبة|inventory|crm/i], base: 25000, duration: '20-35 days' },
  { key: 'security', patterns: [/security|cyber|penetration|pentest|أمن/i], base: 10000, duration: '7-14 days' },
  { key: 'dashboard', patterns: [/dashboard|admin|لوحة تحكم|panel/i], base: 9000, duration: '8-14 days' },
  { key: 'website', patterns: [/website|site|web|موقع/i], base: 4500, duration: '5-10 days' },
  { key: 'landing', patterns: [/landing|صفحة هبوط|one page/i], base: 2500, duration: '3-5 days' },
];

const ADDONS: Array<{ patterns: RegExp[]; description: string; price: number }> = [
  { patterns: [/admin|لوحة تحكم/i], description: 'Admin dashboard', price: 3000 },
  { patterns: [/multilingual|multi\s*language|عربي|english|لغتين/i], description: 'Multi-language support', price: 1500 },
  { patterns: [/payment|دفع|stripe|tap|mada/i], description: 'Payment gateway integration', price: 2000 },
  { patterns: [/sms|whatsapp|واتساب|رسائل/i], description: 'SMS / WhatsApp notifications', price: 1000 },
  { patterns: [/seo|محركات البحث/i], description: 'SEO setup', price: 1800 },
  { patterns: [/hosting|استضافة|deployment|نشر/i], description: 'Hosting and deployment setup', price: 900 },
];

const QUESTION_BANK = [
  'ما نوع المشروع بالتحديد: موقع شركة، متجر، تطبيق، أو نظام داخلي؟',
  'هل تحتاج لوحة تحكم، تسجيل دخول، أو صلاحيات متعددة؟',
  'هل يوجد عدد صفحات أو أقسام محدد، وهل تريد عربي/إنجليزي؟',
  'هل تريد ربط الدفع، واتساب، البريد، أو أي تكاملات خارجية؟',
];

function clampInt(value: string | undefined, fallback: number, min: number, max: number) {
  const num = Number.parseInt(value || '', 10);
  if (!Number.isFinite(num)) return fallback;
  return Math.max(min, Math.min(max, num));
}

function parseList(value: string | undefined) {
  if (!value?.trim()) return null;
  return value.split(',').map((item) => item.trim()).filter(Boolean);
}

function getBaseUrl(req?: Request) {
  if (process.env.PUBLIC_DOWNLOAD_BASE) return process.env.PUBLIC_DOWNLOAD_BASE.replace(/\/$/, '');
  if (req) {
    try {
      const url = new URL(req.url);
      return `${url.protocol}//${url.host}`;
    } catch {
      // ignore
    }
  }
  return '';
}

export function isArabic(text: string) {
  return /[\u0600-\u06FF]/.test(text);
}

export function isQuotationIntent(text: string) {
  return /(?:عرض\s*سعر|تسعير|تقدير|فاتورة|invoice|quotation|quote|pricing|price|estimate|cost|كم\s*يكلف|سعر\s*السوق|market\s*price|proposal|عرض\s*مبدئي)/i.test(text);
}

export function sanitizeHistory(history: unknown): ChatMessage[] {
  if (!Array.isArray(history)) return [];
  const messages: ChatMessage[] = [];
  for (const item of history) {
    if (item && typeof item === 'object' && 'role' in item && 'content' in item) {
      const role = (item as any).role;
      const content = (item as any).content;
      if ((role === 'user' || role === 'assistant') && typeof content === 'string') {
        messages.push({ role, content: content.substring(0, 4000) });
      }
    }
  }
  return messages.slice(-8);
}

function normalizeText(value: unknown) {
  return typeof value === 'string' ? value.trim() : '';
}

function safeNumber(value: unknown, fallback: number) {
  const num = Number(value);
  return Number.isFinite(num) ? num : fallback;
}

function pickService(brief: string) {
  const text = brief.toLowerCase();
  for (const entry of SERVICE_KEYWORDS) {
    if (entry.patterns.some((pattern) => pattern.test(text))) return entry;
  }
  return { key: 'custom', base: 6500, duration: '7-12 days' };
}

function deriveProjectTitle(brief: string, docType: DocumentType) {
  const clean = brief.replace(/\s+/g, ' ').trim();
  if (!clean) return docType === 'invoice' ? 'Invoice preparation' : 'Quotation preparation';
  return clean.split(' ').slice(0, 7).join(' ');
}

function buildQuestions(input: { clientName: string; brief: string; marketCity: string }) {
  const questions: string[] = [];
  if (!input.brief || input.brief.length < 24) questions.push(QUESTION_BANK[0]);
  if (!/\b(admin|dashboard|لوحة|login|تسجيل)\b/i.test(input.brief)) questions.push(QUESTION_BANK[1]);
  if (!/\b(ar|english|arabic|عربي|انجليزي)\b/i.test(input.brief)) questions.push(QUESTION_BANK[2]);
  if (!/\b(payment|whatsapp|sms|api|integration|تكامل)\b/i.test(input.brief)) questions.push(QUESTION_BANK[3]);
  if (!input.clientName) questions.unshift('ما اسم العميل أو الجهة المستفيدة؟');
  return Array.from(new Set(questions)).slice(0, 4);
}

function formatMoney(amount: number, currency: string) {
  try {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency, maximumFractionDigits: 0 }).format(amount);
  } catch {
    return `${Math.round(amount).toLocaleString('en-US')} ${currency}`;
  }
}

function buildId(prefix: string) {
  const stamp = new Date().toISOString().replace(/[-:TZ.]/g, '').slice(0, 12);
  const random = crypto.randomBytes(3).toString('hex').toUpperCase();
  return `${prefix}-${stamp}-${random}`;
}

function estimateAddons(brief: string) {
  return ADDONS.filter((addon) => addon.patterns.some((pattern) => pattern.test(brief))).map((addon) => ({
    description: addon.description,
    price: addon.price,
  }));
}

async function searchMarketPrices(brief: string, city: string) {
  if (!MARKET_SEARCH_ENABLED || MARKET_SEARCH_PROVIDER !== 'brave') return [] as MarketReference[];
  const apiKey = process.env.BRAVE_SEARCH_API_KEY;
  if (!apiKey) return [] as MarketReference[];

  const queries = [
    `${brief} ${city} Saudi Arabia SAR price`,
    `${brief} السعودية ${city} سعر`,
  ].slice(0, MARKET_SEARCH_MAX_CITIES);

  const collected: MarketReference[] = [];
  for (const query of queries) {
    const url = new URL('https://api.search.brave.com/res/v1/web/search');
    url.searchParams.set('q', query);
    url.searchParams.set('country', MARKET_SEARCH_COUNTRY);
    url.searchParams.set('search_lang', MARKET_SEARCH_LANG);
    url.searchParams.set('count', String(MARKET_SEARCH_RESULTS_PER_CITY));

    try {
      const response = await fetch(url.toString(), {
        headers: {
          Accept: 'application/json',
          'X-Subscription-Token': apiKey,
        },
      });
      const data = await response.json().catch(() => null) as any;
      const results = Array.isArray(data?.web?.results) ? data.web.results : [];
      for (const item of results.slice(0, MARKET_SEARCH_RESULTS_PER_CITY)) {
        const snippet = normalizeText(item?.description || item?.snippet || '');
        if (!snippet) continue;
        const priceMatch = snippet.match(/(?:SAR|ريال|SR)\s*([0-9,]+(?:\.[0-9]+)?)|([0-9,]+(?:\.[0-9]+)?)\s*(?:SAR|ريال|SR)/i);
        const priceHint = priceMatch ? Number((priceMatch[1] || priceMatch[2]).replace(/,/g, '')) : undefined;
        collected.push({
          title: normalizeText(item?.title || 'Market reference'),
          url: normalizeText(item?.url || ''),
          snippet,
          priceHint,
        });
      }
    } catch {
      // ignore individual search failures
    }
  }

  return collected.slice(0, 8);
}

function inferMarketAnchor(basePrice: number, references: MarketReference[]) {
  const hints = references.map((item) => item.priceHint).filter((n): n is number => Number.isFinite(n));
  if (hints.length === 0) return basePrice;
  const avg = hints.reduce((a, b) => a + b, 0) / hints.length;
  if (avg <= 0) return basePrice;
  return Math.round((basePrice + avg) / 2);
}

export async function estimateQuotation(input: unknown): Promise<EstimateResult> {
  const payload = (input && typeof input === 'object' ? input : {}) as Record<string, unknown>;
  const requestText = normalizeText(payload.request || payload.brief || payload.message);
  const brief = requestText || normalizeText(payload.description || payload.scope);
  const clientName = normalizeText(payload.clientName || payload.customerName || payload.client || '');
  const city = normalizeText(payload.marketCity || payload.city || 'Riyadh') || 'Riyadh';
  const docType = (normalizeText(payload.docType).toLowerCase() === 'invoice' ? 'invoice' : 'quotation') as DocumentType;
  const currency = normalizeText(payload.currency || DEFAULT_CURRENCY) || DEFAULT_CURRENCY;
  const taxRate = safeNumber(payload.taxRate, DEFAULT_TAX_RATE);

  const questions = buildQuestions({ clientName, brief, marketCity: city });
  const shouldAskMore = brief.length < 20 || questions.length >= 4 && brief.length < 50;

  if (shouldAskMore) {
    return {
      shouldAskMore: true,
      ready: false,
      questions,
      message: 'More details are required to prepare an accurate quotation.',
    };
  }

  const service = pickService(brief);
  const addons = estimateAddons(brief);
  const marketReferences = await searchMarketPrices(brief, city);

  const basePrice = inferMarketAnchor(service.base, marketReferences);
  const marketBoost = marketReferences.length > 0 ? Math.min(0.18, marketReferences.length * 0.025) : 0;
  const primaryPrice = Math.round(basePrice * (1 + marketBoost));
  const items: LineItem[] = [
    {
      description: `${service.key.replace(/_/g, ' ').replace(/\b\w/g, (m) => m.toUpperCase())} implementation`,
      quantity: 1,
      unitPrice: primaryPrice,
      total: primaryPrice,
    },
    ...addons.map((addon) => ({
      description: addon.description,
      quantity: 1,
      unitPrice: addon.price,
      total: addon.price,
    })),
  ];

  const subtotal = items.reduce((sum, item) => sum + item.total, 0);
  const taxAmount = Math.round((subtotal * taxRate) / 100);
  const total = subtotal + taxAmount;
  const duration = typeof service.duration === 'string' ? service.duration : '7-12 days';
  const draftId = buildId(docType === 'invoice' ? 'INV' : 'QTN');
  const quotationNo = draftId;
  const projectTitle = deriveProjectTitle(brief, docType);
  const marketSummary = marketReferences.length
    ? [
        `Search results were found for ${city}, Saudi Arabia.`,
        `Market references included ${marketReferences.length} live results.`,
        `Estimated pricing was anchored to the collected market signals.`,
      ]
    : [
        `No live market API key was available, so the estimate used internal pricing rules.`,
        `You can enable Brave Search to enrich the quotation with live market references.`,
      ];

  const notes = [
    'This quotation is a guided estimate and can be refined after scope confirmation.',
    'Taxes are calculated according to the configured tax rate.',
  ];

  const draft: EstimateDraft = {
    draftId,
    quotationNo,
    docType,
    clientName: clientName || 'Client',
    projectTitle,
    brief,
    marketCity: city,
    currency,
    taxRate,
    duration,
    items,
    subtotal,
    taxAmount,
    total,
    marketSummary,
    marketReferences,
    notes,
    createdAt: new Date().toISOString(),
  };

  return {
    shouldAskMore: false,
    ready: true,
    draftId,
    quotationNo,
    total: formatMoney(total, currency),
    duration,
    downloadUrl: buildDownloadUrl(draft),
    draft,
  };
}

export async function finalizeQuotation(input: unknown, req?: Request): Promise<FinalizeResult> {
  const estimate = await estimateQuotation(input);
  if (!estimate.draft) {
    throw new Error('Draft is missing.');
  }
  const document = estimate.draft;
  saveDocumentRecord({ ...document, finalizedAt: new Date().toISOString() });
  const token = encodeDownloadToken(document);
  const baseUrl = getBaseUrl(req);
  const downloadUrl = baseUrl ? `${baseUrl}/api/download/${token}` : `/api/download/${token}`;
  return {
    quotationNo: document.quotationNo,
    total: formatMoney(document.total, document.currency),
    duration: document.duration,
    downloadUrl,
    pdfUrl: downloadUrl,
    document,
    saved: true,
  };
}

export function buildQuotationReply(result: { quotationNo?: string; draftId?: string; total?: string | number; duration?: string; downloadUrl?: string }, language: 'ar' | 'en' = 'ar') {
  const quotationNo = result.quotationNo || result.draftId || 'N/A';
  const total = typeof result.total === 'number' ? formatMoney(result.total, DEFAULT_CURRENCY) : (result.total || 'N/A');
  const duration = result.duration || 'N/A';
  const downloadUrl = result.downloadUrl || '';
  if (language === 'en') {
    return [
      'Your quotation has been prepared successfully.',
      `Quotation No: ${quotationNo}`,
      `Total: ${total}`,
      `Delivery time: ${duration}`,
      downloadUrl ? `Download PDF: ${downloadUrl}` : '',
    ].filter(Boolean).join('\n');
  }
  return [
    'تم إعداد عرض السعر بنجاح.',
    `رقم العرض: ${quotationNo}`,
    `الإجمالي: ${total}`,
    `مدة التنفيذ: ${duration}`,
    downloadUrl ? `تحميل PDF: ${downloadUrl}` : '',
  ].filter(Boolean).join('\n');
}

function buildDownloadUrl(document: EstimateDraft) {
  const token = encodeDownloadToken(document);
  return `/api/download/${token}`;
}

export function encodeDownloadToken(document: EstimateDraft) {
  const payload = JSON.stringify({ v: 1, document });
  return Buffer.from(payload).toString('base64url');
}

export function decodeDownloadToken(token: string): EstimateDraft | null {
  try {
    const raw = Buffer.from(token, 'base64url').toString('utf8');
    const parsed = JSON.parse(raw) as { v?: number; document?: EstimateDraft };
    if (!parsed || parsed.v !== 1 || !parsed.document) return null;
    return parsed.document;
  } catch {
    return null;
  }
}

function ensureStore() {
  if (!fs.existsSync(STORE_DIR)) fs.mkdirSync(STORE_DIR, { recursive: true });
  if (!fs.existsSync(STORE_FILE)) fs.writeFileSync(STORE_FILE, '[]', 'utf8');
}

export function readDocuments(): any[] {
  try {
    ensureStore();
    const raw = fs.readFileSync(STORE_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveDocumentRecord(doc: Record<string, unknown>) {
  try {
    ensureStore();
    const docs = readDocuments();
    docs.unshift(doc);
    fs.writeFileSync(STORE_FILE, JSON.stringify(docs.slice(0, 200), null, 2), 'utf8');
    return true;
  } catch {
    return false;
  }
}

export function requireIntegrationAuth(req: Request) {
  const configuredKey = process.env.INTEGRATION_API_KEY || '';
  if (!configuredKey) return true;
  const headerKey = req.headers.get('x-wasltech-api-key')?.trim() || '';
  const auth = req.headers.get('authorization') || '';
  const bearer = auth.toLowerCase().startsWith('bearer ') ? auth.slice(7).trim() : '';
  return headerKey === configuredKey || bearer === configuredKey;
}

export function buildIntegrationInfo() {
  return {
    ok: true,
    auth: 'x-wasltech-api-key or Bearer token',
    endpoints: {
      estimate: '/api/estimate',
      finalize: '/api/integrations/finalize',
      salesAgent: '/api/integrations/sales-agent',
      generate: '/api/generate',
      saveDoc: '/api/save-doc',
      documents: '/api/documents',
      preview: '/api/preview',
      download: '/api/download/:token',
    },
    marketSearch: {
      enabled: MARKET_SEARCH_ENABLED,
      provider: MARKET_SEARCH_PROVIDER,
      country: MARKET_SEARCH_COUNTRY,
      lang: MARKET_SEARCH_LANG,
      cities: MARKET_SEARCH_CITIES.slice(0, MARKET_SEARCH_MAX_CITIES),
      resultsPerCity: MARKET_SEARCH_RESULTS_PER_CITY,
    },
  };
}

function escapePdfText(text: string) {
  return text.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');
}

function wrapText(text: string, max = 90) {
  const words = text.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let current = '';
  for (const word of words) {
    const next = current ? `${current} ${word}` : word;
    if (next.length > max) {
      if (current) lines.push(current);
      current = word;
    } else {
      current = next;
    }
  }
  if (current) lines.push(current);
  return lines.length ? lines : [''];
}

type PdfLine = { text: string; size?: number };

function buildPdfObjects(linesByPage: PdfLine[][]) {
  const objects: string[] = [];
  const kids: string[] = [];
  const fontObjNum = 3 + linesByPage.length * 2;

  objects[1] = '<< /Type /Catalog /Pages 2 0 R >>';
  objects[2] = `<< /Type /Pages /Kids [${linesByPage.map((_, idx) => `${3 + idx * 2} 0 R`).join(' ')}] /Count ${linesByPage.length} >>`;

  linesByPage.forEach((pageLines, idx) => {
    const pageObj = 3 + idx * 2;
    const contentObj = pageObj + 1;
    const content = pageLines.map((line, i) => {
      const size = line.size || 11;
      const y = 780 - i * (size + 6);
      return `BT /F1 ${size} Tf 50 ${y} Td (${escapePdfText(line.text)}) Tj ET`;
    }).join('\n');
    objects[pageObj] = `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 ${fontObjNum} 0 R >> >> /Contents ${contentObj} 0 R >>`;
    objects[contentObj] = `<< /Length ${Buffer.byteLength(content, 'utf8')} >>\nstream\n${content}\nendstream`;
  });

  objects[fontObjNum] = '<< /Type /Font /Subtype /Type1 /BaseFont /Courier >>';
  return objects;
}

function buildPdfBufferFromLines(lines: PdfLine[][]) {
  const objects = buildPdfObjects(lines);
  const body: Buffer[] = [Buffer.from('%PDF-1.4\n', 'utf8')];
  const offsets: number[] = [0];
  let currentLength = body[0].length;

  for (let i = 1; i < objects.length; i += 1) {
    if (!objects[i]) continue;
    offsets[i] = currentLength;
    const chunk = Buffer.from(`${i} 0 obj\n${objects[i]}\nendobj\n`, 'utf8');
    body.push(chunk);
    currentLength += chunk.length;
  }

  const xrefPos = currentLength;
  const objCount = objects.length - 1;
  let xref = `xref\n0 ${objCount + 1}\n0000000000 65535 f \n`;
  for (let i = 1; i <= objCount; i += 1) {
    const offset = offsets[i] || 0;
    xref += `${String(offset).padStart(10, '0')} 00000 n \n`;
  }
  const trailer = `trailer\n<< /Size ${objCount + 1} /Root 1 0 R >>\nstartxref\n${xrefPos}\n%%EOF`;
  body.push(Buffer.from(`${xref}${trailer}`, 'utf8'));
  return Buffer.concat(body);
}

export function renderPdfBuffer(document: EstimateDraft) {
  const lines: PdfLine[] = [
    { text: 'WASLTECH QUOTATION', size: 18 },
    { text: `Document No: ${document.quotationNo}` },
    { text: `Client: ${document.clientName}` },
    { text: `Project: ${document.projectTitle}` },
    { text: `City: ${document.marketCity}` },
    { text: `Generated: ${new Date(document.createdAt).toLocaleString('en-GB')}` },
    { text: '' },
    { text: 'Scope', size: 13 },
    ...wrapText(document.brief, 92).map((text) => ({ text: `  ${text}` })),
    { text: '' },
    { text: 'Items', size: 13 },
  ];

  for (const item of document.items) {
    lines.push({ text: `${item.description}` });
    lines.push({ text: `  Qty ${item.quantity} | Unit ${formatMoney(item.unitPrice, document.currency)} | Total ${formatMoney(item.total, document.currency)}` });
  }

  lines.push({ text: '' }, { text: 'Market Notes', size: 13 });
  for (const note of document.marketSummary) {
    wrapText(note, 92).forEach((text) => lines.push({ text: `  ${text}` }));
  }
  lines.push({ text: '' }, { text: 'Totals', size: 13 });
  lines.push({ text: `Subtotal: ${formatMoney(document.subtotal, document.currency)}` });
  lines.push({ text: `Tax (${document.taxRate}%): ${formatMoney(document.taxAmount, document.currency)}` });
  lines.push({ text: `Total: ${formatMoney(document.total, document.currency)}` });
  lines.push({ text: `Estimated duration: ${document.duration}` });
  lines.push({ text: '' }, { text: 'Notes', size: 13 });
  for (const note of document.notes) {
    wrapText(note, 92).forEach((text) => lines.push({ text: `  ${text}` }));
  }

  const pages: PdfLine[][] = [];
  const perPage = 42;
  for (let i = 0; i < lines.length; i += perPage) {
    pages.push(lines.slice(i, i + perPage));
  }
  return buildPdfBufferFromLines(pages.length ? pages : [[{ text: 'WASLTECH DOCUMENT' }]]);
}
