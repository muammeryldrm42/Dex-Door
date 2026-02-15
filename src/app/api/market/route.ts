import { NextRequest, NextResponse } from 'next/server';
import { fetchMarketDataForMints } from '@/lib/market';

export async function GET(request: NextRequest) {
  const mintsParam = request.nextUrl.searchParams.get('mints') || '';
  const mints = mintsParam
    .split(',')
    .map((mint) => mint.trim())
    .filter(Boolean)
    .slice(0, 30);

  if (mints.length === 0) {
    return NextResponse.json({ market: {} });
  }

  try {
    const market = await fetchMarketDataForMints(mints);
    return NextResponse.json({ market });
  } catch (error) {
    console.error('Error fetching market data:', error);
    return NextResponse.json({ market: {}, error: 'Failed to fetch market data' }, { status: 200 });
  }
}
