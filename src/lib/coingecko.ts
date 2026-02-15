import { ChartDataPoint } from './types';

const COINGECKO_API_BASE = 'https://api.coingecko.com/api/v3';

export interface CoinGeckoPriceResponse {
  prices: [number, number][];
  market_caps: [number, number][];
  total_volumes: [number, number][];
}

// Fetch price history from CoinGecko
export async function fetchPriceHistory(
  coingeckoId: string,
  days: number = 7
): Promise<ChartDataPoint[]> {
  const apiKey = process.env.COINGECKO_API_KEY;
  const headers: HeadersInit = apiKey ? { 'X-CG-API-KEY': apiKey } : {};

  const url = `${COINGECKO_API_BASE}/coins/${coingeckoId}/market_chart?vs_currency=usd&days=${days}`;

  try {
    const response = await fetch(url, { headers });
    if (!response.ok) {
      throw new Error(`CoinGecko API error: ${response.status}`);
    }

    const data: CoinGeckoPriceResponse = await response.json();

    return data.prices.map(([timestamp, price]) => ({
      timestamp,
      price,
    }));
  } catch (error) {
    console.error('Error fetching CoinGecko data:', error);
    throw error;
  }
}

// Generate mock price data for development/demo
export function generateMockPriceData(days: number, basePrice: number = 100): ChartDataPoint[] {
  const now = Date.now();
  const data: ChartDataPoint[] = [];
  let price = basePrice;

  for (let i = days; i >= 0; i--) {
    const timestamp = now - i * 24 * 60 * 60 * 1000;
    // Random walk: +/- 5% per day
    const change = (Math.random() - 0.5) * 0.1;
    price = price * (1 + change);
    data.push({ timestamp, price });
  }

  return data;
}

// Downsample data for better chart performance
export function downsampleData(
  data: ChartDataPoint[],
  targetPoints: number
): ChartDataPoint[] {
  if (data.length <= targetPoints) return data;
  const step = Math.ceil(data.length / targetPoints);
  return data.filter((_, i) => i % step === 0);
}
