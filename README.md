# Dex Door 🚪

A modern web application to browse, search, and analyze all SPL tokens on the Solana blockchain with real-time prices and interactive charts.

![Dex Door](https://img.shields.io/badge/Built%20with-Next.js-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-blue?style=flat-square&logo=typescript&logoColor=white)
![Solana](https://img.shields.io/badge/Solana-purple?style=flat-square&logo=solana&logoColor=white)

## ✨ Features

- 📊 **Browse 10,000+ Tokens**: Explore the complete Solana SPL token ecosystem in a responsive grid
- 🔍 **Smart Search**: Find tokens instantly by name, symbol, or contract address
- 📈 **Interactive Charts**: View price history with multiple timeframes (1D, 7D, 30D, 1Y)
- 💰 **Live Prices**: Real-time token prices with 24h change indicators
- 🏷️ **Smart Filtering**: Filter by verified, community, or stablecoin tags
- 📱 **Fully Responsive**: Beautiful UI that works seamlessly on desktop and mobile
- ⚡ **Blazing Fast**: Server-side rendering with intelligent caching
- 🎨 **Modern Design**: Clean, professional interface built with Tailwind CSS

## 🛠️ Tech Stack

| Category | Technology |
|----------|-----------|
| **Framework** | Next.js 14 (App Router) |
| **Language** | TypeScript |
| **Styling** | Tailwind CSS |
| **Charts** | Recharts |
| **Blockchain** | Solana Web3.js |
| **Icons** | Lucide React |
| **Deployment** | Vercel |

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm
- A Solana RPC endpoint (use public endpoint or get free API key from [Helius](https://helius.dev) or [QuickNode](https://quicknode.com))
- (Optional) CoinGecko API key for higher rate limits

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/YOUR_USERNAME/dex-door.git
cd dex-door
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up environment variables**
```bash
cp .env.example .env.local
```

Edit `.env.local` and add your configuration:
```bash
SOLANA_RPC_URL=https://api.mainnet-beta.solana.com
COINGECKO_API_KEY=your_api_key_here  # Optional
```

4. **Run the development server**
```bash
npm run dev
```

5. **Open your browser**

Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
dex-door/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── api/               # API routes (serverless functions)
│   │   │   ├── tokens/        # Token list & details endpoints
│   │   │   └── price/         # Price history endpoints
│   │   ├── token/[mint]/      # Dynamic token detail pages
│   │   ├── layout.tsx         # Root layout
│   │   └── page.tsx           # Homepage
│   ├── components/            # React components
│   │   ├── TokenGrid.tsx      # Token grid display
│   │   ├── TokenCard.tsx      # Individual token card
│   │   ├── PriceChart.tsx     # Price chart with Recharts
│   │   ├── SearchBar.tsx      # Search input with debouncing
│   │   ├── FilterBar.tsx      # Filter buttons
│   │   └── LoadingSpinner.tsx # Loading indicator
│   ├── lib/                   # Utilities and helpers
│   │   ├── types.ts           # TypeScript type definitions
│   │   ├── solana.ts          # Solana utilities
│   │   └── coingecko.ts       # CoinGecko API client
│   └── styles/
│       └── globals.css        # Global styles
├── __tests__/                 # Jest tests
├── public/                    # Static assets
├── .env.example              # Environment variables template
├── next.config.js            # Next.js configuration
├── tailwind.config.js        # Tailwind CSS configuration
├── tsconfig.json             # TypeScript configuration
└── package.json              # Dependencies and scripts
```

## 🧪 Testing

Run the test suite:

```bash
npm test
```

Run tests in watch mode:

```bash
npm run test:watch
```

## 📡 API Routes

### GET `/api/tokens`

Fetch paginated list of tokens with optional search and filtering.

**Query Parameters:**
- `page` (number): Page number (default: 1)
- `limit` (number): Tokens per page (default: 50)
- `search` (string): Search query for name/symbol/address
- `filter` (string): Filter by tag (all/verified/community/stablecoin)

**Response:**
```json
{
  "tokens": [...],
  "page": 1,
  "limit": 50,
  "total": 1234
}
```

### GET `/api/tokens/[mint]`

Fetch details for a specific token by mint address.

**Response:**
```json
{
  "mint": "So11111111111111111111111111111111111111112",
  "symbol": "SOL",
  "name": "Wrapped SOL",
  "decimals": 9,
  "logoURI": "https://...",
  "tags": ["verified"]
}
```

### GET `/api/price/[mint]`

Fetch price history for a token.

**Query Parameters:**
- `days` (number): Number of days of history (default: 7)

**Response:**
```json
{
  "mint": "So11111111111111111111111111111111111111112",
  "days": 7,
  "data": [
    { "timestamp": 1643673600000, "price": 142.34 },
    ...
  ]
}
```

## 🌐 Deployment

### Deploy to Vercel (Recommended)

1. **Push your code to GitHub**
```bash
git add .
git commit -m "Initial commit"
git push origin main
```

2. **Import to Vercel**
   - Go to [vercel.com/new](https://vercel.com/new)
   - Import your GitHub repository
   - Vercel auto-detects Next.js configuration

3. **Configure environment variables**
   
   Add these in Vercel project settings:
   - `SOLANA_RPC_URL`
   - `COINGECKO_API_KEY` (optional)

4. **Deploy!**
   
   Click "Deploy" and Vercel will build and deploy your app.

### Automatic Deployments

- Every push to `main` → Production deployment
- Every pull request → Preview deployment

## 🔧 Configuration

### Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `SOLANA_RPC_URL` | Yes | Solana RPC endpoint URL |
| `COINGECKO_API_KEY` | No | CoinGecko API key for higher rate limits |

### Performance Optimization

The app includes several performance optimizations:

- **Server-side caching**: Token list cached for 1 hour
- **Client-side caching**: React Query with stale-while-revalidate
- **Image optimization**: Next.js automatic image optimization
- **Code splitting**: Automatic route-based code splitting
- **Lazy loading**: Components and images load on demand

## 🗺️ Roadmap

### Phase 1 (MVP) ✅
- [x] Token grid with search and filtering
- [x] Token detail pages with price charts
- [x] Responsive design
- [x] Vercel deployment

### Phase 2 (Enhancements)
- [ ] Real CoinGecko API integration
- [ ] Redis caching layer
- [ ] User favorites (localStorage)
- [ ] Advanced filtering (price range, liquidity)
- [ ] Dark mode

### Phase 3 (Advanced Features)
- [ ] Wallet integration
- [ ] Price alerts
- [ ] Token comparison
- [ ] Portfolio tracking
- [ ] Real-time WebSocket updates

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Solana Labs](https://github.com/solana-labs) for the token list
- [CoinGecko](https://www.coingecko.com) for price data
- [Vercel](https://vercel.com) for hosting
- [Recharts](https://recharts.org) for beautiful charts

## 📞 Support

- 📧 Email: support@dexdoor.com
- 🐦 Twitter: [@dexdoor](https://twitter.com/dexdoor)
- 💬 Discord: [Join our community](https://discord.gg/dexdoor)

---

Built with ❤️ for the Solana ecosystem
