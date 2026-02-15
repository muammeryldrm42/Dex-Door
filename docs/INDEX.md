# Dex Door - Project Documentation

## 📚 Documentation Index

This folder contains all the documentation for the Dex Door project.

### Core Documents

1. **[README.md](../README.md)** - Main project overview, installation, and quick start
2. **[CONTRIBUTING.md](../CONTRIBUTING.md)** - Guidelines for contributing to the project
3. **[DEPLOYMENT.md](../DEPLOYMENT.md)** - Detailed deployment instructions for various platforms
4. **[LICENSE](../LICENSE)** - MIT License

### Quick Links

- **Getting Started**: See README.md for installation instructions
- **API Documentation**: See API Routes section in README.md
- **Deployment**: See DEPLOYMENT.md for platform-specific guides
- **Contributing**: See CONTRIBUTING.md for development workflow

### Project Overview

Dex Door is a Next.js application that allows users to:
- Browse all SPL tokens on Solana
- Search and filter tokens
- View detailed token information
- Analyze price charts with multiple timeframes

### Architecture

```
Frontend (Next.js + React)
    ↓
API Routes (Serverless Functions)
    ↓
Data Sources (Solana RPC, Token List, CoinGecko)
```

### Key Technologies

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Charts**: Recharts
- **Blockchain**: Solana Web3.js
- **Deployment**: Vercel

### Development Workflow

1. Clone repository
2. Install dependencies: `npm install`
3. Configure environment: Copy `.env.example` to `.env.local`
4. Run dev server: `npm run dev`
5. Make changes and test
6. Run tests: `npm test`
7. Commit and push
8. Vercel automatically deploys

### Project Structure

```
src/
├── app/           # Pages and API routes
├── components/    # React components
├── lib/          # Utilities and types
└── styles/       # Global styles
```

### Support

- GitHub Issues: Report bugs and request features
- Email: support@dexdoor.com
- Discord: Community discussions

---

Last updated: 2024
