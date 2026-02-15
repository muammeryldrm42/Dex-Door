'use client';

import { Token } from '@/lib/types';
import Link from 'next/link';
import Image from 'next/image';

interface TokenCardProps {
  token: Token;
}

export default function TokenCard({ token }: TokenCardProps) {
  // Mock price data (in production, fetch from API or pass as prop)
  const mockPrice = Math.random() * 100 + 1;
  const mockChange = (Math.random() - 0.5) * 20;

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
              <span className="text-white font-semibold text-lg">
                {token.symbol.charAt(0)}
              </span>
            </div>
          )}
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-gray-900 truncate">
              {token.name}
            </h3>
            <p className="text-sm text-gray-500">{token.symbol}</p>
          </div>
        </div>
        
        <div className="space-y-1">
          <p className="text-xl font-bold text-gray-900">
            ${mockPrice.toFixed(2)}
          </p>
          <p
            className={`text-sm font-medium ${
              mockChange >= 0 ? 'text-green-600' : 'text-red-600'
            }`}
          >
            {mockChange >= 0 ? '+' : ''}
            {mockChange.toFixed(2)}%
          </p>
        </div>

        {token.tags && token.tags.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1">
            {token.tags.slice(0, 2).map((tag) => (
              <span
                key={tag}
                className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </Link>
  );
}
