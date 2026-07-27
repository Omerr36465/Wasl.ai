import { NextResponse } from 'next/server';

export const runtime = 'nodejs';

export async function GET() {
  return NextResponse.json({
    CLOUDFLARE_ACCOUNT_ID: Boolean(process.env.CLOUDFLARE_ACCOUNT_ID),
    CLOUDFLARE_API_TOKEN: Boolean(process.env.CLOUDFLARE_API_TOKEN),
    INTEGRATION_API_KEY: Boolean(process.env.INTEGRATION_API_KEY),
    BRAVE_SEARCH_API_KEY: Boolean(process.env.BRAVE_SEARCH_API_KEY),
    PUBLIC_DOWNLOAD_BASE: Boolean(process.env.PUBLIC_DOWNLOAD_BASE),
  });
}
