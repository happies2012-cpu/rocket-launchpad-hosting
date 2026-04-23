'use client';

import { useEffect, useState } from 'react';
import { Plus, ExternalLink, Trash2, Copy, CheckCircle, AlertCircle } from 'lucide-react';
import Link from 'next/link';

export default function DeploymentsPage() {
  const [deployments, setDeployments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState<string | null>(null);

  useEffect(() => {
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

  const copyUrl = (url: string, id: string) => {
    navigator.clipboard.writeText(url);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'running':
        return 'text-green-600';
      case 'deployed':
        return 'text-green-600';
      case 'draft':
        return 'text-yellow-600';
      case 'failed':
        return 'text-red-600';
      default:
        return 'text-gray-600';
    }
  };

  return (
    <div className="p-6 sm:p-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold">Deployments</h1>
          <p className="text-muted-foreground mt-1">Manage your applications and infrastructure</p>
        </div>
        <Link href="/dashboard/deployments/new" className="btn-primary flex items-center gap-2">
          <Plus className="w-5 h-5" />
          New Deployment
        </Link>
      </div>

      {loading ? (
        <div className="text-center py-12 text-muted-foreground">Loading deployments...</div>
      ) : deployments.length === 0 ? (
        <div className="text-center py-16 border border-border rounded-lg">
          <div className="mb-4 text-muted-foreground">
            <svg className="w-16 h-16 mx-auto opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold mb-2">No deployments yet</h2>
          <p className="text-muted-foreground mb-6 max-w-md mx-auto">
            Create your first deployment to get started hosting your applications
          </p>
          <Link href="/dashboard/deployments/new" className="btn-primary inline-flex items-center gap-2">
            <Plus className="w-4 h-4" />
            Create Your First Deployment
          </Link>
        </div>
      ) : (
        <div className="grid gap-4">
          {deployments.map(deployment => (
            <div
              key={deployment.id}
              className="border border-border rounded-lg p-6 hover:border-primary/50 transition-colors"
            >
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-4">
                <div className="flex-1">
                  <h3 className="text-xl font-bold mb-1">{deployment.name}</h3>
                  <p className="text-sm text-muted-foreground">{deployment.description}</p>
                </div>
                <div className={`flex items-center gap-2 font-semibold capitalize ${getStatusColor(deployment.status)}`}>
                  {deployment.status === 'deployed' || deployment.status === 'running' ? (
                    <CheckCircle className="w-4 h-4" />
                  ) : (
                    <AlertCircle className="w-4 h-4" />
                  )}
                  {deployment.status}
                </div>
              </div>

              {deployment.deployment_url && (
                <div className="mb-4 p-3 bg-muted rounded-lg flex items-center justify-between">
                  <a
                    href={`https://${deployment.deployment_url}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:underline text-sm font-mono flex-1 truncate"
                  >
                    {deployment.deployment_url}
                  </a>
                  <div className="flex items-center gap-2 ml-2">
                    <button
                      onClick={() => copyUrl(deployment.deployment_url, deployment.id)}
                      className="p-1 hover:bg-background rounded transition-colors"
                      title="Copy URL"
                    >
                      {copied === deployment.id ? (
                        <CheckCircle className="w-4 h-4 text-green-600" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </button>
                    <a
                      href={`https://${deployment.deployment_url}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-1 hover:bg-background rounded transition-colors"
                      title="Open in new tab"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              )}

              <div className="grid sm:grid-cols-3 gap-4 mb-4 py-4 border-y border-border">
                {[
                  { label: 'Git Repository', value: deployment.git_repo_url || 'N/A' },
                  { label: 'Branch', value: deployment.branch || 'main' },
                  { label: 'Created', value: new Date(deployment.created_at).toLocaleDateString() },
                ].map((item, i) => (
                  <div key={i}>
                    <p className="text-xs text-muted-foreground mb-1">{item.label}</p>
                    <p className="font-medium text-sm truncate">{item.value}</p>
                  </div>
                ))}
              </div>

              <div className="flex gap-2">
                <Link
                  href={`/dashboard/deployments/${deployment.id}`}
                  className="btn-outline text-sm"
                >
                  View Details
                </Link>
                <button className="btn-outline text-sm flex items-center gap-2 text-destructive hover:bg-destructive/10">
                  <Trash2 className="w-4 h-4" />
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
