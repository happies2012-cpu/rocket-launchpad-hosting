# RocketLaunchpad - Complete Setup Guide

## 🚀 Quick Setup (5 Minutes)

### 1. Clone & Install
```bash
git clone https://github.com/happies2012-cpu/rocket-launchpad-hosting.git
cd rocket-launchpad-hosting
npm install
```

### 2. Environment Variables
```bash
cp .env.example .env.local
```

Edit `.env.local` and fill in:
- **Supabase**: URL & API keys from supabase.com
- **Stripe**: Keys from stripe.com dashboard
- **OpenAI/Anthropic**: API keys from provider dashboards
- **JWT_SECRET**: Generate with `openssl rand -base64 32`

### 3. Database Setup
1. Go to [supabase.com](https://supabase.com) and create a project
2. Go to SQL Editor
3. Copy the entire content of `scripts/setup-db.sql`
4. Paste and execute in SQL Editor
5. Tables are created with RLS policies enabled

### 4. Start Development
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) ✅

---

## 📋 Full Setup Instructions

### Prerequisites Checklist

- [ ] Node.js 20+ installed (`node --version`)
- [ ] npm 9+ installed (`npm --version`)
- [ ] Git installed
- [ ] GitHub account (for deployments)
- [ ] Supabase account (free tier available)
- [ ] Stripe account (test mode for dev)
- [ ] OpenAI or Anthropic API key

### Step 1: Create Supabase Project

1. Go to [supabase.com](https://supabase.com)
2. Click "New Project"
3. Fill in project details:
   - Name: `rocket-launchpad`
   - Database Password: (save securely)
   - Region: Choose closest to you
4. Wait 2-3 minutes for creation
5. Go to Settings → API
6. Copy and save:
   - Project URL (NEXT_PUBLIC_SUPABASE_URL)
   - Anon Key (NEXT_PUBLIC_SUPABASE_ANON_KEY)
   - Service Role Key (SUPABASE_SERVICE_ROLE_KEY)

### Step 2: Set Up Database

1. In Supabase, go to SQL Editor
2. Click "New Query"
3. Open `/scripts/setup-db.sql`
4. Copy entire content
5. Paste into SQL Editor
6. Click "Run"
7. Wait for tables to be created ✅

**Tables created:**
- `users` - User accounts
- `deployments` - App deployments
- `instances` - Running instances
- `billing_records` - Payment records
- `api_keys` - API authentication
- `audit_logs` - Activity logs

### Step 3: Configure Stripe

#### Get Test Keys

1. Go to [stripe.com](https://stripe.com)
2. Login or create account
3. Go to Developers → API Keys
4. Use test mode keys:
   - Publishable Key → NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY
   - Secret Key → STRIPE_SECRET_KEY

#### Configure Webhook

1. Go to Developers → Webhooks
2. Click "Add endpoint"
3. Endpoint URL: `http://localhost:3000/api/stripe/webhook`
4. Events: `checkout.session.completed`, `customer.subscription.deleted`
5. Copy Signing Secret → STRIPE_WEBHOOK_SECRET

### Step 4: Get AI API Keys

#### OpenAI
1. Go to [platform.openai.com](https://platform.openai.com)
2. Create account or login
3. Go to API Keys
4. Create new secret key
5. Copy → OPENAI_API_KEY

#### Anthropic (Optional)
1. Go to [console.anthropic.com](https://console.anthropic.com)
2. Create account
3. Get API key
4. Copy → ANTHROPIC_API_KEY

### Step 5: Create Environment File

```bash
cp .env.example .env.local
```

Edit `.env.local`:

```bash
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

# Stripe
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...

# AI
OPENAI_API_KEY=sk-...
ANTHROPIC_API_KEY=sk-ant-...

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
JWT_SECRET=your_random_32_char_secret_generated_with_openssl
```

### Step 6: Install & Run

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) 🎉

---

## 🧪 Testing the Application

### Test User Registration
1. Go to [/register](http://localhost:3000/register)
2. Enter email: `test@example.com`
3. Password: `Test123456` (8+ chars)
4. Click "Create Account"
5. Should redirect to dashboard ✅

### Test Deployment Creation
1. From dashboard, click "New Deployment"
2. Fill in:
   - Name: `my-test-app`
   - Description: `Test deployment`
   - Git URL: `https://github.com/vercel/next.js`
   - Branch: `canary`
3. Click "Create Deployment"
4. You should see the deployment in the list ✅

### Test AI Features
1. On "New Deployment", click "Generate with AI"
2. Wait for AI to analyze the app
3. View suggested build and start commands ✅

### Test Payments (Stripe Test Mode)
1. Go to [/pricing](http://localhost:3000/pricing)
2. Click "Upgrade to Pro"
3. Use Stripe test card: `4242 4242 4242 4242`
4. Any future date and any CVC
5. Complete checkout ✅

---

## 🚀 Production Deployment

### Deploy to Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Follow prompts to:
# 1. Connect GitHub repo
# 2. Add environment variables
# 3. Deploy
```

Or use one-click deploy:
[Deploy to Vercel](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fhappies2012-cpu%2Frocket-launchpad-hosting)

### Deploy to AWS EC2

See [DEPLOYMENT.md](./DEPLOYMENT.md) for full AWS instructions.

### Deploy with Docker

```bash
# Build
docker build -t rocket-launchpad .

# Run
docker run -p 3000:3000 \
  -e NEXT_PUBLIC_SUPABASE_URL=xxx \
  -e NEXT_PUBLIC_SUPABASE_ANON_KEY=xxx \
  -e SUPABASE_SERVICE_ROLE_KEY=xxx \
  -e STRIPE_SECRET_KEY=xxx \
  -e STRIPE_WEBHOOK_SECRET=xxx \
  -e OPENAI_API_KEY=xxx \
  -e JWT_SECRET=xxx \
  rocket-launchpad
```

---

## 📚 API Quick Test

### Register User
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email":"user@example.com",
    "password":"secure123",
    "name":"Test User"
  }'
```

Expected response:
```json
{
  "success": true,
  "user": {
    "id": "uuid",
    "email": "user@example.com",
    "name": "Test User"
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### Create Deployment
```bash
curl -X POST http://localhost:3000/api/deployments \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name":"my-app",
    "git_repo_url":"https://github.com/user/repo",
    "branch":"main"
  }'
```

---

## 🐛 Troubleshooting

### Dependencies Won't Install
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules
rm -rf node_modules package-lock.json

# Reinstall
npm install
```

### Database Connection Failed
1. Check environment variables in `.env.local`
2. Verify Supabase URL is correct
3. Check if Supabase project is active
4. Test connection: `supabase status`

### Stripe Webhook Not Working (Local)
Use ngrok to expose local server:
```bash
ngrok http 3000
# Update Stripe webhook URL to: https://xxxx.ngrok.io/api/stripe/webhook
```

### AI Features Not Working
1. Check API key is valid: `curl https://api.openai.com/v1/models -H "Authorization: Bearer $OPENAI_API_KEY"`
2. Check quota and billing in OpenAI dashboard
3. Try switching to Anthropic if OpenAI fails

### CORS Errors
1. Check `NEXT_PUBLIC_APP_URL` is set correctly
2. Verify domain in Stripe CORS settings
3. Check Supabase CORS configuration

---

## 📦 What's Included

### Pages (11 total)
- ✅ Home page with features
- ✅ Login & Registration
- ✅ Pricing page with plans
- ✅ Dashboard overview
- ✅ Deployments list
- ✅ New deployment form
- ✅ Settings page
- ✅ Billing/invoices page
- ✅ Documentation
- ✅ 404 error page

### APIs (7 endpoints)
- ✅ `/api/auth/register` - User registration
- ✅ `/api/auth/login` - User login
- ✅ `/api/deployments` - List & create deployments
- ✅ `/api/stripe/checkout` - Payment checkout
- ✅ `/api/stripe/webhook` - Payment webhooks
- ✅ `/api/ai/analyze` - AI analysis
- ✅ `/api/mcp` - Model Context Protocol

### Features
- ✅ JWT authentication
- ✅ Supabase PostgreSQL database
- ✅ Stripe payments integration
- ✅ OpenAI/Anthropic AI integration
- ✅ MCP API for AI integration
- ✅ CLI tool for deployments
- ✅ Full-featured dashboard
- ✅ Admin settings page
- ✅ Comprehensive documentation

### Tools & Integrations
- ✅ TypeScript for type safety
- ✅ Tailwind CSS for styling
- ✅ AI SDK 6 for LLM integration
- ✅ Supabase with RLS policies
- ✅ Stripe for payments
- ✅ Docker support
- ✅ Vercel deployment ready

---

## 🔒 Security Checklist

Before going to production:

- [ ] Change JWT_SECRET to a random 32+ char string
- [ ] Enable HTTPS/SSL certificates
- [ ] Set up Stripe webhook signing verification
- [ ] Enable Supabase RLS policies
- [ ] Configure CORS properly
- [ ] Set secure cookie flags
- [ ] Enable rate limiting
- [ ] Set up error logging (Sentry)
- [ ] Enable database backups
- [ ] Rotate API keys regularly

---

## 📞 Support

- **Docs**: [/docs](http://localhost:3000/docs)
- **Email**: support@rocketlaunchpad.dev
- **Discord**: [Join community](https://discord.gg/rocket)
- **Issues**: [GitHub](https://github.com/happies2012-cpu/rocket-launchpad-hosting/issues)

---

## 🎓 Next Steps

1. ✅ Set up local development
2. 🔧 Customize branding/colors in `app/globals.css`
3. 🚀 Test all features locally
4. 📝 Review API documentation
5. 🔐 Set production environment variables
6. 📊 Set up monitoring
7. 🌍 Deploy to production

Happy launching! 🚀
