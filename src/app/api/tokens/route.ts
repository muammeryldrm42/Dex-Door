import { NextRequest, NextResponse } from 'next/server';
import { Token } from '@/lib/types';

const TOKEN_LIST_URL = 'https://cdn.jsdelivr.net/gh/solana-labs/token-list@main/src/tokens/solana.tokenlist.json';

let cachedTokenList: any = null;
let cacheTimestamp = 0;
const CACHE_TTL = 60 * 60 * 1000;

async function getTokenList() {
  const now = Date.now();

  if (cachedTokenList && now - cacheTimestamp < CACHE_TTL) {
    return cachedTokenList;
  }

  const response = await fetch(TOKEN_LIST_URL, {
    next: { revalidate: 3600 },
  });
  const data = await response.json();

  cachedTokenList = data;
  cacheTimestamp = now;

  return data;
}

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const page = parseInt(searchParams.get('page') || '1');
  const limit = parseInt(searchParams.get('limit') || '50');
  const search = searchParams.get('search') || '';

  try {
    const data = await getTokenList();
    let tokens: any[] = data.tokens.filter((token: any) => token.chainId === 101);

    if (search) {
      const query = search.toLowerCase();
      tokens = tokens.filter((token: any) =>
        token.name.toLowerCase().includes(query) ||
        token.symbol.toLowerCase().includes(query) ||
        token.address.toLowerCase().includes(query)
      );
    }

    const startIndex = (page - 1) * limit;
    const paginatedTokens = tokens.slice(startIndex, startIndex + limit);

    const enrichedTokens: Token[] = paginatedTokens.map((token: any) => ({
      mint: token.address,
      symbol: token.symbol,
      name: token.name,
      decimals: token.decimals,
      logoURI: token.logoURI,
      extensions: token.extensions,
    }));

    return NextResponse.json({
      tokens: enrichedTokens,
      page,
      limit,
      total: tokens.length,
    });
  } catch (error) {
    console.error('Error fetching tokens:', error);
    return NextResponse.json({ error: 'Failed to fetch tokens' }, { status: 500 });
  }
}
