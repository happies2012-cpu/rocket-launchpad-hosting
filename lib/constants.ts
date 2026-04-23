export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  REGISTER: '/register',
  PRICING: '/pricing',
  DOCS: '/docs',
  DASHBOARD: '/dashboard',
  DEPLOYMENTS: '/dashboard/deployments',
  SETTINGS: '/dashboard/settings',
  BILLING: '/dashboard/billing',
};

export const API_ROUTES = {
  AUTH_REGISTER: '/api/auth/register',
  AUTH_LOGIN: '/api/auth/login',
  DEPLOYMENTS: '/api/deployments',
  STRIPE_CHECKOUT: '/api/stripe/checkout',
  STRIPE_WEBHOOK: '/api/stripe/webhook',
  AI_ANALYZE: '/api/ai/analyze',
  MCP: '/api/mcp',
};

export const SUBSCRIPTION_TIERS = {
  FREE: 'free',
  PRO: 'pro',
  ENTERPRISE: 'enterprise',
} as const;

export const DEPLOYMENT_STATUS = {
  DRAFT: 'draft',
  BUILDING: 'building',
  RUNNING: 'running',
  FAILED: 'failed',
  PAUSED: 'paused',
} as const;

export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  INTERNAL_SERVER_ERROR: 500,
  SERVICE_UNAVAILABLE: 503,
} as const;

export const ERROR_MESSAGES = {
  UNAUTHORIZED: 'Unauthorized. Please log in.',
  INVALID_TOKEN: 'Invalid or expired token.',
  USER_NOT_FOUND: 'User not found.',
  DEPLOYMENT_NOT_FOUND: 'Deployment not found.',
  INVALID_EMAIL: 'Invalid email address.',
  WEAK_PASSWORD: 'Password must be at least 8 characters.',
  USER_EXISTS: 'User already exists.',
  INVALID_CREDENTIALS: 'Invalid email or password.',
  INTERNAL_ERROR: 'An unexpected error occurred.',
  RATE_LIMIT: 'Too many requests. Please try again later.',
} as const;

export const JWT_CONFIG = {
  SECRET: process.env.JWT_SECRET || 'default-secret',
  EXPIRY: '7d',
  ALGORITHM: 'HS256',
} as const;

export const STRIPE_CONFIG = {
  PUBLIC_KEY: process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY || '',
  SECRET_KEY: process.env.STRIPE_SECRET_KEY || '',
  WEBHOOK_SECRET: process.env.STRIPE_WEBHOOK_SECRET || '',
} as const;

export const SUPABASE_CONFIG = {
  URL: process.env.NEXT_PUBLIC_SUPABASE_URL || '',
  ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '',
  SERVICE_ROLE_KEY: process.env.SUPABASE_SERVICE_ROLE_KEY || '',
} as const;

export const APP_CONFIG = {
  NAME: 'RocketLaunchpad',
  DESCRIPTION: 'Deploy your apps in seconds with AI-powered configuration',
  URL: process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
  VERSION: '1.0.0',
} as const;

export const PAGINATION = {
  DEFAULT_LIMIT: 10,
  MAX_LIMIT: 100,
  DEFAULT_OFFSET: 0,
} as const;

export const LIMITS = {
  MAX_DEPLOYMENTS_FREE: 1,
  MAX_DEPLOYMENTS_PRO: 10,
  MAX_DEPLOYMENTS_ENTERPRISE: 999,
  MAX_API_KEYS: 50,
  MAX_BUILD_TIME_MINUTES: 60,
  MAX_LOG_SIZE_MB: 100,
} as const;
