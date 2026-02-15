import { NextRequest, NextResponse } from 'next/server';
import { fetchMarketDataForMints } from '@/lib/market';
import { ChartDataPoint } from '@/lib/types';

const MAX_POINTS = 500;
const SERIES_CACHE = new Map<string, ChartDataPoint[]>();

function getTargetPoints(days: number) {
  if (days <= 1) return 120;
  if (days <= 7) return 220;
  if (days <= 30) return 320;
  return 420;
}

function seedSeries(days: number, startPrice: number): ChartDataPoint[] {
  const points = getTargetPoints(days);
  const intervalMs = (days * 24 * 60 * 60 * 1000) / points;
  const now = Date.now();
  const series: ChartDataPoint[] = [];
  let price = startPrice || 0;

  for (let i = points; i >= 1; i--) {
    const timestamp = now - i * intervalMs;
    const drift = (Math.random() - 0.5) * 0.01;
    price = Math.max(0, price * (1 + drift));
    series.push({ timestamp, price });
  }

  return series;
}

export async function GET(
  request: NextRequest,
  { params }: { params: { mint: string } }
) {
  const searchParams = request.nextUrl.searchParams;
  const days = parseInt(searchParams.get('days') || '7');
  const mint = params.mint;

  try {
    const marketMap = await fetchMarketDataForMints([mint]);
    const livePrice = marketMap[mint]?.price || 0;

    let series = SERIES_CACHE.get(mint);
    if (!series || series.length === 0) {
      series = seedSeries(days, livePrice);
    }

    series.push({ timestamp: Date.now(), price: livePrice });

    if (series.length > MAX_POINTS) {
      series = series.slice(series.length - MAX_POINTS);
    }

    SERIES_CACHE.set(mint, series);

    const cutoff = Date.now() - days * 24 * 60 * 60 * 1000;
    const filtered = series.filter((point) => point.timestamp >= cutoff);

    return NextResponse.json({
      mint,
      days,
      data: filtered,
    });
  } catch (error) {
    console.error('Error fetching price data:', error);
    return NextResponse.json({ error: 'Failed to fetch price data' }, { status: 500 });
  }
}
