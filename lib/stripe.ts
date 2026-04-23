import Stripe from 'stripe';
import { supabaseServer } from './supabase';

const stripeSecret = process.env.STRIPE_SECRET_KEY || '';
export const stripe = new Stripe(stripeSecret, {
  apiVersion: '2024-04-10',
});

export const PRICING_PLANS = {
  free: {
    name: 'Free',
    price: 0,
    deployments: 1,
    bandwidth: '10GB',
    features: ['Basic hosting', '1 deployment', 'Community support'],
    stripeId: null,
  },
  pro: {
    name: 'Pro',
    price: 2900,
    deployments: 10,
    bandwidth: '1TB',
    features: ['10 deployments', '1TB bandwidth', 'Email support', 'Custom domains'],
    stripeId: 'price_pro_monthly',
  },
  enterprise: {
    name: 'Enterprise',
    price: 9900,
    deployments: 999,
    bandwidth: 'Unlimited',
    features: ['Unlimited deployments', 'Unlimited bandwidth', 'Priority support', 'Custom SLAs'],
    stripeId: 'price_enterprise_monthly',
  },
};

export async function createOrGetStripeCustomer(userId: string, email: string) {
  const { data: user } = await supabaseServer
    .from('users')
    .select('stripe_customer_id')
    .eq('id', userId)
    .single();

  if (user?.stripe_customer_id) {
    return user.stripe_customer_id;
  }

  const customer = await stripe.customers.create({
    email,
    metadata: { userId },
  });

  await supabaseServer
    .from('users')
    .update({ stripe_customer_id: customer.id })
    .eq('id', userId);

  return customer.id;
}

export async function createCheckoutSession(
  customerId: string,
  priceId: string,
  successUrl: string,
  cancelUrl: string
) {
  return stripe.checkout.sessions.create({
    customer: customerId,
    line_items: [{ price: priceId, quantity: 1 }],
    mode: 'subscription',
    success_url: successUrl,
    cancel_url: cancelUrl,
  });
}

export async function cancelSubscription(subscriptionId: string) {
  return stripe.subscriptions.cancel(subscriptionId);
}
