import { TokenMarketData } from './types';

const DEXSCREENER_BASE_URL = `${process.env.DEXSCREENER_API_URL || 'https://api.dexscreener.com/latest/dex'}/tokens`;

interface DexScreenerPair {
  chainId: string;
  priceUsd?: string;
  fdv?: number;
  marketCap?: number;
  volume?: {
    h24?: number;
  };
  priceChange?: {
    h24?: number;
  };
  baseToken: {
    address: string;
  };
  liquidity?: {
    usd?: number;
  };
}

interface DexScreenerResponse {
  pairs?: DexScreenerPair[];
}

function pickBestPair(pairs: DexScreenerPair[]): DexScreenerPair | undefined {
  return pairs
    .filter((pair) => pair.chainId === 'solana')
    .sort((a, b) => (b.liquidity?.usd || 0) - (a.liquidity?.usd || 0))[0];
}

export async function fetchMarketDataForMints(mints: string[]): Promise<Record<string, TokenMarketData>> {
  if (mints.length === 0) {
    return {};
  }

  const uniqueMints = [...new Set(mints)].slice(0, 30);

  const response = await fetch(`${DEXSCREENER_BASE_URL}/${uniqueMints.join(',')}`, {
    next: { revalidate: 20 },
  });

  if (!response.ok) {
    throw new Error(`DexScreener API error: ${response.status}`);
  }

  const data: DexScreenerResponse = await response.json();
  const byMint: Record<string, DexScreenerPair[]> = {};

  for (const pair of data.pairs || []) {
    if (pair.chainId !== 'solana') continue;
    const mint = pair.baseToken.address;
    byMint[mint] = byMint[mint] || [];
    byMint[mint].push(pair);
  }

  const result: Record<string, TokenMarketData> = {};

  for (const mint of uniqueMints) {
    const bestPair = pickBestPair(byMint[mint] || []);
    if (!bestPair) continue;

    result[mint] = {
      price: Number(bestPair.priceUsd || 0),
      priceChange24h: Number(bestPair.priceChange?.h24 || 0),
      marketCap: bestPair.marketCap,
      fdv: bestPair.fdv,
      volume24h: bestPair.volume?.h24,
      updatedAt: Date.now(),
    };
  }

  return result;
}
