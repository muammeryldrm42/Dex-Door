'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, Copy, ExternalLink } from 'lucide-react';
import PriceChart from '@/components/PriceChart';
import LoadingSpinner from '@/components/LoadingSpinner';
import { Token, ChartDataPoint, TokenMarketData } from '@/lib/types';
import { formatCurrency, formatNumber, formatPercentage, shortenAddress } from '@/lib/format';

export default function TokenDetailPage() {
  const params = useParams();
  const mint = params.mint as string;

  const [token, setToken] = useState<Token | null>(null);
  const [market, setMarket] = useState<TokenMarketData | null>(null);
  const [priceData, setPriceData] = useState<ChartDataPoint[]>([]);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);
  const [selectedTimeframe, setSelectedTimeframe] = useState('7');

  useEffect(() => {
    let alive = true;

    async function fetchTokenData() {
      try {
        setLoading(true);

        const tokenRes = await fetch(`/api/tokens/${mint}`);
        if (!tokenRes.ok) {
          throw new Error('Token not found');
        }
        const tokenData = await tokenRes.json();

        const marketRes = await fetch(`/api/market?mints=${mint}`);
        const marketJson = await marketRes.json();

        const priceRes = await fetch(`/api/price/${mint}?days=${selectedTimeframe}`);
        const priceJson = await priceRes.json();

        if (!alive) return;
        setToken(tokenData);
        setMarket(marketJson.market?.[mint] || null);
        setPriceData(priceJson.data || []);
      } catch (error) {
        console.error('Error fetching token data:', error);
      } finally {
        if (alive) setLoading(false);
      }
    }

    fetchTokenData();

    const interval = setInterval(async () => {
      try {
        const marketRes = await fetch(`/api/market?mints=${mint}`);
        const marketJson = await marketRes.json();
        const priceRes = await fetch(`/api/price/${mint}?days=${selectedTimeframe}`);
        const priceJson = await priceRes.json();

        if (!alive) return;
        setMarket(marketJson.market?.[mint] || null);
        setPriceData(priceJson.data || []);
      } catch (error) {
        console.error('Error refreshing live data:', error);
      }
    }, 20000);

    return () => {
      alive = false;
      clearInterval(interval);
    };
  }, [mint, selectedTimeframe]);

  const copyAddress = () => {
    navigator.clipboard.writeText(mint);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <LoadingSpinner />
      </div>
    );
  }

  if (!token) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <p className="text-red-600 text-center">Token not found</p>
        <div className="text-center mt-4">
          <Link href="/" className="text-blue-600 hover:text-blue-800">
            ← Back to tokens
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-6">
      <Link href="/" className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-800 mb-6">
        <ArrowLeft size={20} />
        Back to tokens
      </Link>

      <div className="bg-white border border-gray-200 rounded-lg p-6 mb-6">
        <div className="flex items-start gap-4">
          {token.logoURI ? (
            <Image
              src={token.logoURI}
              alt={token.name}
              width={64}
              height={64}
              className="rounded-full"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
            />
          ) : (
            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-2xl">{token.symbol.charAt(0)}</span>
            </div>
          )}
          <div className="flex-1">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              {token.name} ({token.symbol})
            </h1>
            <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
              <code className="bg-gray-100 px-2 py-1 rounded font-mono">{shortenAddress(mint, 8)}</code>
              <button onClick={copyAddress} className="p-1 hover:bg-gray-100 rounded transition-colors" title="Copy address">
                <Copy size={16} />
              </button>
              {copied && <span className="text-green-600 text-xs">Copied!</span>}
              <a
                href={`https://solscan.io/token/${mint}`}
                target="_blank"
                rel="noopener noreferrer"
                className="p-1 hover:bg-gray-100 rounded transition-colors"
                title="View on Solscan"
              >
                <ExternalLink size={16} />
              </a>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-5 gap-4 mt-6">
          <div>
            <p className="text-sm text-gray-500">Price</p>
            <p className="text-2xl font-bold text-gray-900">{market ? formatCurrency(market.price) : '—'}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">24h Change</p>
            <p className={`text-2xl font-bold ${market && market.priceChange24h >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              {market ? formatPercentage(market.priceChange24h) : '—'}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Market Cap</p>
            <p className="text-2xl font-bold text-gray-900">{market?.marketCap ? `$${formatNumber(market.marketCap)}` : '—'}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">FDV</p>
            <p className="text-2xl font-bold text-gray-900">{market?.fdv ? `$${formatNumber(market.fdv)}` : '—'}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Decimals</p>
            <p className="text-2xl font-bold text-gray-900">{token.decimals}</p>
          </div>
        </div>
      </div>

      <div className="mb-4 flex gap-2">
        {['1', '7', '30', '365'].map((days) => (
          <button
            key={days}
            onClick={() => setSelectedTimeframe(days)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              selectedTimeframe === days
                ? 'bg-blue-600 text-white'
                : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
            }`}
          >
            {days === '1' ? '1D' : days === '7' ? '7D' : days === '30' ? '30D' : '1Y'}
          </button>
        ))}
      </div>

      <PriceChart
        data={priceData}
        timeframe={selectedTimeframe === '1' ? '1D' : selectedTimeframe === '7' ? '7D' : selectedTimeframe === '30' ? '30D' : '1Y'}
      />
    </div>
  );
}
