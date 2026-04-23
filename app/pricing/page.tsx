'use client';

import { Navigation } from '@/components/nav';
import { Check, Zap } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

const plans = [
  {
    id: 'free',
    name: 'Free',
    price: '$0',
    description: 'Perfect for getting started',
    deployments: 1,
    bandwidth: '10GB',
    features: [
      'Basic hosting',
      '1 deployment',
      'Community support',
      'Basic analytics',
      'Shared infrastructure',
    ],
    cta: 'Get Started',
  },
  {
    id: 'pro',
    name: 'Pro',
    price: '$29',
    period: '/month',
    description: 'For growing projects',
    deployments: 10,
    bandwidth: '1TB',
    features: [
      '10 deployments',
      '1TB bandwidth',
      'Email support',
      'Custom domains',
      'Environment variables',
      'Deploy hooks',
      'Advanced analytics',
      'SSL certificate included',
    ],
    cta: 'Upgrade to Pro',
    popular: true,
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: '$99',
    period: '/month',
    description: 'For large teams',
    deployments: 999,
    bandwidth: 'Unlimited',
    features: [
      'Unlimited deployments',
      'Unlimited bandwidth',
      'Priority support',
      'Custom SLAs',
      'Dedicated infrastructure',
      'Advanced security',
      'Team collaboration',
      'Custom integrations',
      'Audit logs',
    ],
    cta: 'Contact Sales',
  },
];

export default function PricingPage() {
  const router = useRouter();
  const [loading, setLoading] = useState<string | null>(null);

  const handleUpgrade = async (planId: string) => {
    const token = localStorage.getItem('auth_token');
    if (!token) {
      router.push('/login');
      return;
    }

    if (planId === 'free') {
      router.push('/dashboard');
      return;
    }

    setLoading(planId);

    try {
      const res = await fetch('/api/stripe/checkout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({ planId }),
      });

      const data = await res.json();

      if (data.sessionId) {
        // Redirect to Stripe checkout
        window.location.href = `https://checkout.stripe.com/pay/${data.sessionId}`;
      }
    } catch (error) {
      console.error('Upgrade error:', error);
    } finally {
      setLoading(null);
    }
  };

  return (
    <>
      <Navigation />
      <main className="flex-1">
        <section className="py-16 sm:py-24">
          <div className="container">
            <div className="text-center mb-16">
              <h1 className="text-4xl sm:text-5xl font-bold mb-4">Simple, Transparent Pricing</h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Choose the plan that fits your needs. No hidden fees, cancel anytime.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {plans.map(plan => (
                <div
                  key={plan.id}
                  className={`relative rounded-lg border p-8 transition-all ${
                    plan.popular
                      ? 'border-primary ring-2 ring-primary/20 md:scale-105'
                      : 'border-border hover:border-primary/50'
                  }`}
                >
                  {plan.popular && (
                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                      <div className="inline-flex items-center gap-1 bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-semibold">
                        <Zap className="w-4 h-4" />
                        Most Popular
                      </div>
                    </div>
                  )}

                  <div className="mb-8">
                    <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                    <p className="text-muted-foreground text-sm mb-4">{plan.description}</p>

                    <div className="mb-6">
                      <div className="text-4xl font-bold">
                        {plan.price}
                        {plan.period && <span className="text-lg text-muted-foreground">{plan.period}</span>}
                      </div>
                    </div>

                    <div className="space-y-2 mb-6 text-sm">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold">{plan.deployments}</span>
                        <span className="text-muted-foreground">deployments</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="font-semibold">{plan.bandwidth}</span>
                        <span className="text-muted-foreground">bandwidth</span>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => handleUpgrade(plan.id)}
                    disabled={loading === plan.id}
                    className={`w-full mb-8 py-2.5 font-semibold rounded-md transition-colors ${
                      plan.popular
                        ? 'btn-primary'
                        : 'btn-outline'
                    }`}
                  >
                    {loading === plan.id ? 'Processing...' : plan.cta}
                  </button>

                  <div className="space-y-3">
                    {plan.features.map((feature, i) => (
                      <div key={i} className="flex items-start gap-3">
                        <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                        <span className="text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 sm:py-24 bg-primary/5 border-t border-border">
          <div className="container text-center">
            <h2 className="text-3xl font-bold mb-4">Frequently Asked Questions</h2>
            <div className="max-w-2xl mx-auto space-y-4 text-left">
              {[
                {
                  q: 'Can I change plans anytime?',
                  a: 'Yes, upgrade or downgrade your plan anytime. Changes take effect at your next billing cycle.',
                },
                {
                  q: 'Do you offer discounts for annual billing?',
                  a: 'Yes, sign up for annual billing and save 20% on Pro and Enterprise plans.',
                },
                {
                  q: 'Is there a free trial?',
                  a: 'Our Free plan is actually a full-featured trial. No credit card required to start.',
                },
                {
                  q: 'What payment methods do you accept?',
                  a: 'We accept all major credit cards, debit cards, and bank transfers for enterprise customers.',
                },
              ].map((faq, i) => (
                <div key={i} className="p-4 border border-border rounded-lg">
                  <h4 className="font-semibold mb-2">{faq.q}</h4>
                  <p className="text-sm text-muted-foreground">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
