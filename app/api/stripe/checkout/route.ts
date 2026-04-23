import { NextRequest, NextResponse } from 'next/server';
import { verifyToken } from '@/lib/auth';
import { createOrGetStripeCustomer, createCheckoutSession, PRICING_PLANS } from '@/lib/stripe';
import { supabaseServer } from '@/lib/supabase';

export async function POST(req: NextRequest) {
  try {
    const token = req.headers.get('authorization')?.replace('Bearer ', '');
    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const decoded = verifyToken(token);
    if (!decoded) {
      return NextResponse.json({ error: 'Invalid token' }, { status: 401 });
    }

    const { planId } = await req.json();
    const plan = PRICING_PLANS[planId as keyof typeof PRICING_PLANS];

    if (!plan || !plan.stripeId) {
      return NextResponse.json({ error: 'Invalid plan' }, { status: 400 });
    }

    const { data: user } = await supabaseServer
      .from('users')
      .select('email')
      .eq('id', decoded.userId)
      .single();

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    const customerId = await createOrGetStripeCustomer(decoded.userId, user.email);

    const origin = req.headers.get('origin') || process.env.NEXT_PUBLIC_APP_URL || '';

    const session = await createCheckoutSession(
      customerId,
      plan.stripeId,
      `${origin}/dashboard?session_id={CHECKOUT_SESSION_ID}`,
      `${origin}/pricing`
    );

    return NextResponse.json({ sessionId: session.id });
  } catch (error: any) {
    console.error('Checkout error:', error);
    return NextResponse.json(
      { error: 'Failed to create checkout session' },
      { status: 500 }
    );
  }
}
