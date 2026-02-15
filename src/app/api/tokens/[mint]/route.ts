import { NextRequest, NextResponse } from 'next/server';

const TOKEN_LIST_URL = 'https://cdn.jsdelivr.net/gh/solana-labs/token-list@main/src/tokens/solana.tokenlist.json';

export async function GET(
  request: NextRequest,
  { params }: { params: { mint: string } }
) {
  const mint = params.mint;

  try {
    const response = await fetch(TOKEN_LIST_URL, {
      next: { revalidate: 3600 },
    });
    const data = await response.json();

    const token = data.tokens.find((t: any) => t.address === mint && t.chainId === 101);

    if (!token) {
      return NextResponse.json({ error: 'Token not found' }, { status: 404 });
    }

    return NextResponse.json({
      mint: token.address,
      symbol: token.symbol,
      name: token.name,
      decimals: token.decimals,
      logoURI: token.logoURI,
      extensions: token.extensions,
    });
  } catch (error) {
    console.error('Error fetching token details:', error);
    return NextResponse.json({ error: 'Failed to fetch token details' }, { status: 500 });
  }
}
