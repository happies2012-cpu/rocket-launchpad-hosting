'use client';

import { useEffect, useState } from 'react';
import { CreditCard, Download, Calendar } from 'lucide-react';
import Link from 'next/link';

export default function BillingPage() {
  const [user, setUser] = useState<any>(null);
  const [invoices, setInvoices] = useState<any[]>([]);

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
    }

    // Mock invoices
    setInvoices([
      {
        id: 'inv_001',
        date: '2024-04-01',
        amount: 2900,
        status: 'paid',
        plan: 'Pro',
      },
      {
        id: 'inv_002',
        date: '2024-03-01',
        amount: 2900,
        status: 'paid',
        plan: 'Pro',
      },
    ]);
  }, []);

  return (
    <div className="p-6 sm:p-8 max-w-3xl">
      <h1 className="text-3xl font-bold mb-8">Billing & Usage</h1>

      {/* Current Plan */}
      <section className="mb-8 border border-border rounded-lg p-6 bg-primary/5">
        <h2 className="text-xl font-bold mb-6">Current Plan</h2>
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 mb-6">
          <div>
            <p className="text-sm text-muted-foreground mb-2">Your Plan</p>
            <h3 className="text-3xl font-bold capitalize">{user?.subscription_tier || 'Free'}</h3>
          </div>
          <div className="text-right">
            <p className="text-sm text-muted-foreground mb-2">Next Billing Date</p>
            <p className="text-lg font-semibold">May 1, 2024</p>
          </div>
        </div>
        <div className="flex gap-3">
          <Link href="/pricing" className="btn-outline">
            View Plans
          </Link>
          {user?.subscription_tier === 'free' && (
            <Link href="/pricing" className="btn-primary">
              Upgrade Plan
            </Link>
          )}
          {user?.subscription_tier !== 'free' && (
            <button className="btn-outline text-destructive border-destructive/30 hover:bg-destructive/10">
              Downgrade
            </button>
          )}
        </div>
      </section>

      {/* Usage */}
      <section className="mb-8 border border-border rounded-lg p-6">
        <h2 className="text-xl font-bold mb-6">Usage This Month</h2>
        <div className="space-y-4">
          {[
            { label: 'Deployments', value: 2, limit: 10 },
            { label: 'Bandwidth', value: 2.4, limit: 1024, unit: 'GB' },
            { label: 'Build Minutes', value: 145, limit: 600 },
          ].map((item, i) => (
            <div key={i}>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium">{item.label}</span>
                <span className="text-sm text-muted-foreground">
                  {item.value}{item.unit || ''} / {item.limit}
                </span>
              </div>
              <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary rounded-full transition-all"
                  style={{ width: `${(item.value / item.limit) * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Payment Method */}
      <section className="mb-8 border border-border rounded-lg p-6">
        <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
          <CreditCard className="w-5 h-5" />
          Payment Method
        </h2>
        <div className="p-4 bg-muted rounded-lg flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-8 bg-primary rounded flex items-center justify-center text-white font-bold text-sm">
              VISA
            </div>
            <div>
              <p className="font-semibold">Visa ending in 4242</p>
              <p className="text-sm text-muted-foreground">Expires 12/25</p>
            </div>
          </div>
          <button className="btn-outline text-sm">Update</button>
        </div>
      </section>

      {/* Invoices */}
      <section className="border border-border rounded-lg">
        <div className="border-b border-border p-6">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <Calendar className="w-5 h-5" />
            Invoices
          </h2>
        </div>

        <div className="divide-y divide-border">
          {invoices.map(invoice => (
            <div
              key={invoice.id}
              className="p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 hover:bg-muted/30 transition-colors"
            >
              <div>
                <p className="font-semibold">{invoice.plan} Plan</p>
                <p className="text-sm text-muted-foreground">{invoice.date}</p>
              </div>
              <div className="text-right">
                <p className="font-bold">${(invoice.amount / 100).toFixed(2)}</p>
                <p className={`text-sm font-medium capitalize ${
                  invoice.status === 'paid' ? 'text-green-600' : 'text-yellow-600'
                }`}>
                  {invoice.status}
                </p>
              </div>
              <button className="btn-outline text-sm flex items-center gap-2">
                <Download className="w-4 h-4" />
                Download
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
