# RocketLaunchpad - Deployment Guide

## Production Deployment

### Prerequisites

- Node.js 20+
- npm/pnpm/yarn
- Supabase Account (for PostgreSQL database)
- Stripe Account (for payments)
- OpenAI or Anthropic API keys (for AI features)

### Environment Setup

1. **Clone the repository**
```bash
git clone https://github.com/happies2012-cpu/rocket-launchpad-hosting.git
cd rocket-launchpad-hosting
npm install
```

2. **Set up environment variables** - Copy `.env.example` to `.env.local` and fill in:

```bash
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key

# Stripe
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_xxx
STRIPE_SECRET_KEY=sk_live_xxx
STRIPE_WEBHOOK_SECRET=whsec_xxx

# AI
OPENAI_API_KEY=sk-xxx
ANTHROPIC_API_KEY=sk-ant-xxx

# App
NEXT_PUBLIC_APP_URL=https://yourdomain.com
JWT_SECRET=your_secure_32_char_secret
```

3. **Set up Database**

```bash
# Run the database schema setup script
# You can either:
# A. Use the Supabase dashboard and copy the SQL from scripts/setup-db.sql
# B. Or use the Supabase CLI:
supabase db push
```

### Local Development

```bash
npm run dev
# Open http://localhost:3000
```

### Building for Production

```bash
npm run build
npm start
```

### Docker Deployment

```bash
# Build Docker image
docker build -t rocket-launchpad .

# Run container
docker run -p 3000:3000 \
  -e NEXT_PUBLIC_SUPABASE_URL=xxx \
  -e NEXT_PUBLIC_SUPABASE_ANON_KEY=xxx \
  # ... add all env vars
  rocket-launchpad

# Or use Docker Compose
docker-compose up -d
```

### Vercel Deployment (Recommended)

1. **Push to GitHub**
```bash
git add .
git commit -m "Production ready"
git push origin main
```

2. **Connect to Vercel**
- Go to [vercel.com](https://vercel.com)
- Import the repository
- Add environment variables from `.env.example`
- Deploy

3. **Set up Stripe Webhooks**
```
Endpoint: https://yourdomain.vercel.app/api/stripe/webhook
Events: checkout.session.completed, customer.subscription.deleted
```

### AWS EC2 Deployment

```bash
# SSH into EC2 instance
ssh -i key.pem ec2-user@your-instance-ip

# Install Node.js
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
nvm install 20

# Clone and setup
git clone https://github.com/happies2012-cpu/rocket-launchpad-hosting.git
cd rocket-launchpad-hosting
npm install
npm run build

# Use PM2 for process management
npm install -g pm2
pm2 start npm --name "rocket-launchpad" -- start
pm2 startup
pm2 save
```

### Performance Optimization

- Enable caching with `Cache-Control` headers
- Use CDN for static assets (Vercel, CloudFlare)
- Enable database connection pooling in Supabase
- Set up monitoring with Vercel Analytics or Sentry
- Use API rate limiting for protection

### Monitoring & Logging

- **Vercel**: Built-in analytics and error tracking
- **Supabase**: Database monitoring and real-time subscriptions
- **Stripe**: Dashboard for payment tracking
- **Optional**: Sentry for error tracking

### Backup & Recovery

```bash
# Supabase automated backups (available on Pro plan+)
# Manual backup:
pg_dump postgresql://user:password@host/dbname > backup.sql

# Restore:
psql postgresql://user:password@host/dbname < backup.sql
```

### SSL/TLS Certificate

- Vercel: Automatic SSL with Let's Encrypt
- Custom domain: Upload certificate in Vercel project settings
- AWS EC2: Use Let's Encrypt with Certbot
- Docker: Use Nginx reverse proxy with certbot

### Database Migration

If moving databases:

```bash
# Export from old database
pg_dump old_db > migration.sql

# Import to new Supabase
psql postgresql://new-user:password@new-host/new_db < migration.sql

# Update environment variables
```

### API Rate Limiting

Recommended limits:
- Auth endpoints: 5 requests per minute
- AI endpoints: 10 requests per minute  
- Deployment endpoints: 20 requests per hour
- General API: 100 requests per minute

### Security Checklist

- [ ] Set secure JWT_SECRET (32+ characters)
- [ ] Enable HTTPS/SSL
- [ ] Set up Stripe webhook signing
- [ ] Configure CORS properly
- [ ] Enable database RLS policies
- [ ] Rotate API keys regularly
- [ ] Set up IP whitelisting if needed
- [ ] Enable rate limiting
- [ ] Set secure cookie flags
- [ ] Audit logs enabled

### Support

For issues:
- Check documentation: `/docs`
- Email: support@rocketlaunchpad.dev
- Discord: https://discord.gg/rocket

## Version History

- v1.0.0 (2024-04-23): Initial production release
  - Authentication with JWT
  - Deployment management
  - Stripe payments
  - AI-powered configuration
  - REST & MCP APIs
  - CLI tool
