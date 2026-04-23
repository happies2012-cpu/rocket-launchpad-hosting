export interface User {
  id: string;
  email: string;
  name: string | null;
  avatar_url: string | null;
  subscription_tier: 'free' | 'pro' | 'enterprise';
  stripe_customer_id: string | null;
  stripe_subscription_id: string | null;
  created_at: string;
  updated_at: string;
}

export interface Deployment {
  id: string;
  user_id: string;
  name: string;
  description: string | null;
  status: 'draft' | 'building' | 'running' | 'failed' | 'paused';
  git_repo_url: string | null;
  branch: string;
  build_command: string | null;
  start_command: string | null;
  environment_variables: Record<string, string>;
  domains: string[];
  deployment_url: string | null;
  logs: string | null;
  created_at: string;
  updated_at: string;
}

export interface Instance {
  id: string;
  deployment_id: string;
  user_id: string;
  region: string;
  status: 'running' | 'stopped' | 'error';
  cpu_usage: number;
  memory_usage: number;
  uptime_hours: number;
  last_health_check: string | null;
  created_at: string;
  updated_at: string;
}

export interface BillingRecord {
  id: string;
  user_id: string;
  stripe_payment_intent_id: string | null;
  amount: number;
  currency: string;
  status: 'pending' | 'succeeded' | 'failed';
  description: string | null;
  created_at: string;
  updated_at: string;
}

export interface ApiKey {
  id: string;
  user_id: string;
  key_hash: string;
  name: string | null;
  last_used: string | null;
  created_at: string;
  updated_at: string;
}

export interface AuditLog {
  id: string;
  user_id: string | null;
  action: string;
  resource_type: string | null;
  resource_id: string | null;
  changes: Record<string, any> | null;
  ip_address: string | null;
  user_agent: string | null;
  created_at: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  price: number;
  deployments: number;
  bandwidth: string;
  features: string[];
  stripeId: string | null;
}

export interface MCPRequest {
  action: string;
  params: Record<string, any>;
}

export interface MCPResponse<T = any> {
  data?: T;
  error?: string;
  total?: number;
}

export interface AuthToken {
  userId: string;
  email: string;
  iat: number;
  exp?: number;
}
