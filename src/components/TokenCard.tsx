'use client';

import { TokenWithPrice } from '@/lib/types';
import Link from 'next/link';
import Image from 'next/image';
import { formatCurrency, formatNumber, formatPercentage } from '@/lib/format';

interface TokenCardProps {
  token: TokenWithPrice;
}

export default function TokenCard({ token }: TokenCardProps) {
  const market = token.market;

  return (
    <Link href={`/token/${token.mint}`}>
      <div className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-lg transition-shadow cursor-pointer h-full">
        <div className="flex items-center gap-3 mb-3">
          {token.logoURI ? (
            <Image
              src={token.logoURI}
              alt={token.name}
              width={40}
              height={40}
              className="rounded-full"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
            />
          ) : (
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
              <span className="text-white font-semibold text-lg">{token.symbol.charAt(0)}</span>
            </div>
          )}
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-gray-900 truncate">{token.name}</h3>
            <p className="text-sm text-gray-500">{token.symbol}</p>
          </div>
        </div>

        <div className="space-y-1 mb-3">
          <p className="text-xl font-bold text-gray-900">
            {market ? formatCurrency(market.price) : '—'}
          </p>
          {market && (
            <p className={`text-sm font-medium ${market.priceChange24h >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              {formatPercentage(market.priceChange24h)}
            </p>
          )}
        </div>

        <div className="grid grid-cols-2 gap-2 text-xs">
          <div>
            <p className="text-gray-500">MC</p>
            <p className="font-semibold text-gray-800">{market?.marketCap ? `$${formatNumber(market.marketCap)}` : '—'}</p>
          </div>
          <div>
            <p className="text-gray-500">FDV</p>
            <p className="font-semibold text-gray-800">{market?.fdv ? `$${formatNumber(market.fdv)}` : '—'}</p>
          </div>
        </div>
      </div>
    </Link>
  );
}
