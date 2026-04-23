'use client';

import { useEffect, useState } from 'react';
import { Rocket, Plus, TrendingUp, Users, Zap } from 'lucide-react';
import Link from 'next/link';

export default function DashboardPage() {
  const [user, setUser] = useState<any>(null);
  const [deployments, setDeployments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
    }

    const fetchDeployments = async () => {
      const token = localStorage.getItem('auth_token');
      if (!token) return;

      try {
        const res = await fetch('/api/deployments', {
          headers: { 'Authorization': `Bearer ${token}` },
        });
        const data = await res.json();
        setDeployments(data.deployments || []);
      } catch (error) {
        console.error('Failed to fetch deployments:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDeployments();
  }, []);

  return (
    <div className="p-6 sm:p-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground mt-1">
            Welcome back, {user?.name || user?.email}
          </p>
        </div>
        <Link href="/dashboard/deployments/new" className="btn-primary flex items-center gap-2">
          <Plus className="w-5 h-5" />
          New Deployment
        </Link>
      </div>

      {/* Stats */}
      <div className="grid md:grid-cols-3 gap-4 mb-8">
        {[
          { icon: Rocket, label: 'Deployments', value: deployments.length },
          { icon: TrendingUp, label: 'Uptime', value: '99.9%' },
          { icon: Zap, label: 'Plan', value: user?.subscription_tier || 'Free' },
        ].map((stat, i) => (
          <div
            key={i}
            className="border border-border rounded-lg p-6 bg-background/50"
          >
            <div className="flex items-center gap-4">
              <div className="p-3 bg-primary/10 rounded-lg">
                <stat.icon className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
                <p className="text-2xl font-bold">{stat.value}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Deployments */}
      <div className="border border-border rounded-lg">
        <div className="border-b border-border p-6 flex items-center justify-between">
          <h2 className="text-xl font-bold">Recent Deployments</h2>
          <Link href="/dashboard/deployments" className="text-primary hover:underline text-sm font-medium">
            View All
          </Link>
        </div>

        {loading ? (
          <div className="p-6 text-center text-muted-foreground">Loading...</div>
        ) : deployments.length === 0 ? (
          <div className="p-12 text-center">
            <Rocket className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
            <p className="text-muted-foreground mb-4">No deployments yet</p>
            <Link href="/dashboard/deployments/new" className="btn-primary inline-flex items-center gap-2">
              <Plus className="w-4 h-4" />
              Create Your First Deployment
            </Link>
          </div>
        ) : (
          <div className="divide-y divide-border">
            {deployments.map((deployment: any) => (
              <div
                key={deployment.id}
                className="p-6 flex items-center justify-between hover:bg-muted/30 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Rocket className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold">{deployment.name}</h3>
                    <p className="text-sm text-muted-foreground">{deployment.deployment_url}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium capitalize">{deployment.status}</p>
                  <p className="text-xs text-muted-foreground">
                    {new Date(deployment.created_at).toLocaleDateString()}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Quick Actions */}
      <div className="mt-8 grid md:grid-cols-2 gap-4">
        <div className="border border-border rounded-lg p-6 bg-background/50">
          <h3 className="font-semibold mb-3 flex items-center gap-2">
            <Zap className="w-5 h-5 text-primary" />
            Quick Tips
          </h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>• Use environment variables for sensitive data</li>
            <li>• Enable auto-deployments from your Git repository</li>
            <li>• Monitor performance with real-time analytics</li>
          </ul>
        </div>
        <div className="border border-border rounded-lg p-6 bg-background/50">
          <h3 className="font-semibold mb-3 flex items-center gap-2">
            <Users className="w-5 h-5 text-primary" />
            Need Help?
          </h3>
          <p className="text-sm text-muted-foreground mb-4">
            Check our documentation or reach out to our support team
          </p>
          <Link href="/docs" className="text-primary hover:underline text-sm font-medium">
            View Documentation →
          </Link>
        </div>
      </div>
    </div>
  );
}
