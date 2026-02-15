# Deployment Guide

This guide covers deploying Dex Door to various platforms.

## Vercel (Recommended)

Vercel is the recommended platform for deploying Next.js applications.

### Option 1: Import from GitHub (Easiest)

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/YOUR_USERNAME/dex-door.git
   git push -u origin main
   ```

2. **Import to Vercel**
   - Go to https://vercel.com/new
   - Click "Import Project"
   - Select your GitHub repository
   - Vercel auto-detects Next.js

3. **Add Environment Variables**
   
   In Vercel dashboard → Project Settings → Environment Variables:
   ```
   SOLANA_RPC_URL=https://api.mainnet-beta.solana.com
   COINGECKO_API_KEY=your_api_key_here
   ```

4. **Deploy**
   - Click "Deploy"
   - Wait for build to complete
   - Your app is live! 🎉

### Option 2: Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Login to Vercel
vercel login

# Deploy
vercel

# Follow prompts to configure project
```

### Automatic Deployments

Once connected to GitHub:
- Push to `main` → Production deployment
- Open PR → Preview deployment
- Every commit → Automatic build

## Netlify

1. **Build Settings**
   - Build command: `npm run build`
   - Publish directory: `.next`
   - Node version: 18.x

2. **Environment Variables**
   Add in Netlify dashboard:
   - `SOLANA_RPC_URL`
   - `COINGECKO_API_KEY`

3. **Deploy**
   ```bash
   npm install netlify-cli -g
   netlify deploy --prod
   ```

## Docker

Create `Dockerfile`:

```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

EXPOSE 3000

CMD ["npm", "start"]
```

Build and run:

```bash
docker build -t dex-door .
docker run -p 3000:3000 -e SOLANA_RPC_URL=your_rpc_url dex-door
```

## Self-Hosted (VPS)

### Prerequisites
- Ubuntu 22.04 or similar
- Node.js 18+
- Nginx (optional, for reverse proxy)
- PM2 (for process management)

### Steps

1. **Clone repository**
   ```bash
   git clone https://github.com/YOUR_USERNAME/dex-door.git
   cd dex-door
   ```

2. **Install dependencies**
   ```bash
   npm ci --production
   ```

3. **Build application**
   ```bash
   npm run build
   ```

4. **Set environment variables**
   ```bash
   export SOLANA_RPC_URL=https://api.mainnet-beta.solana.com
   export COINGECKO_API_KEY=your_key
   ```

5. **Start with PM2**
   ```bash
   npm install -g pm2
   pm2 start npm --name "dex-door" -- start
   pm2 save
   pm2 startup
   ```

6. **Configure Nginx** (optional)
   
   Create `/etc/nginx/sites-available/dex-door`:
   ```nginx
   server {
       listen 80;
       server_name your-domain.com;

       location / {
           proxy_pass http://localhost:3000;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }
   }
   ```

   Enable site:
   ```bash
   sudo ln -s /etc/nginx/sites-available/dex-door /etc/nginx/sites-enabled/
   sudo nginx -t
   sudo systemctl restart nginx
   ```

7. **SSL with Let's Encrypt**
   ```bash
   sudo apt install certbot python3-certbot-nginx
   sudo certbot --nginx -d your-domain.com
   ```

## Environment Variables

### Required
- `SOLANA_RPC_URL`: Solana RPC endpoint

### Optional
- `COINGECKO_API_KEY`: CoinGecko API key for higher rate limits
- `NODE_ENV`: Set to `production` for production builds

### Getting API Keys

**Solana RPC (Free Tier):**
- Helius: https://helius.dev (100k requests/day)
- QuickNode: https://quicknode.com (Free tier available)

**CoinGecko API:**
- Free tier: https://www.coingecko.com/en/api
- 10,000 requests/month free

## Performance Optimization

### Vercel-specific

1. **Enable Edge Functions** (optional)
   
   Update `next.config.js`:
   ```javascript
   export const runtime = 'edge';
   ```

2. **Add Vercel KV for Caching**
   
   Create KV store in Vercel dashboard, then:
   ```typescript
   import { kv } from '@vercel/kv';
   
   await kv.set('token-list', data, { ex: 3600 });
   ```

### General Optimizations

1. **Enable compression** (Nginx)
   ```nginx
   gzip on;
   gzip_types text/plain text/css application/json application/javascript;
   ```

2. **Add caching headers**
   ```javascript
   // next.config.js
   async headers() {
     return [
       {
         source: '/api/tokens',
         headers: [
           { key: 'Cache-Control', value: 's-maxage=300' }
         ]
       }
     ];
   }
   ```

3. **Use CDN for static assets**
   - Vercel automatically uses CDN
   - For self-hosted, use Cloudflare

## Monitoring

### Vercel Analytics
- Enable in Vercel dashboard
- No code changes needed

### Custom Monitoring

Add Sentry for error tracking:

```bash
npm install @sentry/nextjs
```

Configure in `sentry.config.js`

## Troubleshooting

### Build Fails

**Error: Out of memory**
```bash
# Increase Node memory
NODE_OPTIONS="--max_old_space_size=4096" npm run build
```

**Error: Module not found**
```bash
# Clear cache and reinstall
rm -rf node_modules .next
npm install
```

### Runtime Issues

**Error: ECONNREFUSED (RPC)**
- Check `SOLANA_RPC_URL` is set correctly
- Verify RPC endpoint is accessible

**Error: Rate limit exceeded**
- Add `COINGECKO_API_KEY`
- Implement request caching

## Rollback

### Vercel
- Go to Deployments tab
- Find previous successful deployment
- Click "Promote to Production"

### PM2
```bash
# View logs
pm2 logs dex-door

# Restart
pm2 restart dex-door

# Rollback git and rebuild
git checkout previous-commit
npm run build
pm2 restart dex-door
```

## Support

For deployment issues:
- Check the [GitHub Issues](https://github.com/YOUR_USERNAME/dex-door/issues)
- Join our [Discord](https://discord.gg/dexdoor)
- Email: support@dexdoor.com
