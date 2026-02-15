import { NextRequest, NextResponse } from 'next/server';
import { generateMockPriceData } from '@/lib/coingecko';

// Mock price mapping for popular tokens (in production, use CoinGecko API)
const MOCK_PRICES: Record<string, number> = {
  'So11111111111111111111111111111111111111112': 142.34, // SOL
  'EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v': 1.00,  // USDC
  'Es9vMFrzaCERmJfrF4H2FYD4KCoNkY11McCe8BenwNYB': 1.00,  // USDT
  'DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263': 3.45,  // BONK (scaled)
};

export async function GET(
  request: NextRequest,
  { params }: { params: { mint: string } }
) {
  const searchParams = request.nextUrl.searchParams;
  const days = parseInt(searchParams.get('days') || '7');
  const mint = params.mint;

  try {
    // In production, fetch from CoinGecko:
    // const coingeckoId = await getCoingeckoId(mint);
    // const data = await fetchPriceHistory(coingeckoId, days);
    
    // For MVP/demo, generate mock data
    const basePrice = MOCK_PRICES[mint] || 100;
    const mockData = generateMockPriceData(days, basePrice);

    return NextResponse.json({
      mint,
      days,
      data: mockData,
    });
  } catch (error) {
    console.error('Error fetching price data:', error);
    return NextResponse.json(
      { error: 'Failed to fetch price data' },
      { status: 500 }
    );
  }
}
