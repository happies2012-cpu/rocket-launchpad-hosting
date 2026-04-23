import { NextRequest, NextResponse } from 'next/server';
import { stripe } from '@/lib/stripe';
import { supabaseServer } from '@/lib/supabase';

const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET || '';

export async function POST(req: NextRequest) {
  try {
    const body = await req.text();
    const signature = req.headers.get('stripe-signature');

    if (!signature || !webhookSecret) {
      return NextResponse.json({ error: 'Invalid signature' }, { status: 400 });
    }

    const event = stripe.webhooks.constructEvent(body, signature, webhookSecret);

    if (event.type === 'checkout.session.completed') {
      const session = event.data.object as any;
      const customerId = session.customer;

      const { data: user } = await supabaseServer
        .from('users')
        .select('id')
        .eq('stripe_customer_id', customerId)
        .single();

      if (user) {
        const subscription = await stripe.subscriptions.list({
          customer: customerId,
          limit: 1,
        });

        if (subscription.data[0]) {
          const tier = subscription.data[0].metadata?.tier || 'pro';

          await supabaseServer
            .from('users')
            .update({
              subscription_tier: tier,
              stripe_subscription_id: subscription.data[0].id,
            })
            .eq('id', user.id);

          await supabaseServer.from('audit_logs').insert({
            user_id: user.id,
            action: 'subscription_upgraded',
            resource_type: 'subscription',
            changes: { tier },
          });
        }
      }
    }

    if (event.type === 'customer.subscription.deleted') {
      const subscription = event.data.object as any;
      const customerId = subscription.customer;

      const { data: user } = await supabaseServer
        .from('users')
        .select('id')
        .eq('stripe_customer_id', customerId)
        .single();

      if (user) {
        await supabaseServer
          .from('users')
          .update({
            subscription_tier: 'free',
            stripe_subscription_id: null,
          })
          .eq('id', user.id);
      }
    }

    return NextResponse.json({ received: true });
  } catch (error: any) {
    console.error('Webhook error:', error);
    return NextResponse.json(
      { error: 'Webhook processing failed' },
      { status: 400 }
    );
  }
}
