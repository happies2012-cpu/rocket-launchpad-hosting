'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Loader2, AlertCircle, Lightbulb } from 'lucide-react';

export default function NewDeploymentPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    git_repo_url: '',
    branch: 'main',
  });
  const [aiSuggestions, setAiSuggestions] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [generatingAI, setGeneratingAI] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const generateAISuggestions = async () => {
    if (!formData.name) {
      setError('Please enter a deployment name first');
      return;
    }

    setGeneratingAI(true);
    setError('');

    try {
      const token = localStorage.getItem('auth_token');
      if (!token) return;

      const res = await fetch('/api/ai/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({
          appDescription: formData.description || formData.name,
        }),
      });

      const data = await res.json();
      if (data.config) {
        setAiSuggestions(data.config);
      }
    } catch (err: any) {
      setError('Failed to generate AI suggestions');
      console.error(err);
    } finally {
      setGeneratingAI(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const token = localStorage.getItem('auth_token');
      if (!token) {
        router.push('/login');
        return;
      }

      const res = await fetch('/api/deployments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'Failed to create deployment');
        return;
      }

      router.push(`/dashboard/deployments/${data.deployment.id}`);
    } catch (err: any) {
      setError(err.message || 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 sm:p-8 max-w-2xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Create New Deployment</h1>
        <p className="text-muted-foreground mt-1">
          Set up a new application deployment from your Git repository
        </p>
      </div>

      {error && (
        <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-4 flex gap-3 mb-6">
          <AlertCircle className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
          <p className="text-sm text-destructive">{error}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-semibold mb-2">Deployment Name *</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="my-awesome-app"
            className="input-base"
            required
          />
          <p className="text-xs text-muted-foreground mt-1">
            A unique name for your deployment
          </p>
        </div>

        <div>
          <label className="block text-sm font-semibold mb-2">Description</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="What does this application do?"
            className="input-base min-h-24 resize-none"
            rows={4}
          />
          <p className="text-xs text-muted-foreground mt-1">
            Optional description to help identify this deployment
          </p>
        </div>

        <div className="p-4 border border-primary/20 bg-primary/5 rounded-lg">
          <div className="flex gap-3 items-start">
            <Lightbulb className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-sm mb-2">AI-Powered Configuration</h3>
              <p className="text-sm text-muted-foreground mb-3">
                Let our AI analyze your application and suggest optimal build and start commands
              </p>
              <button
                type="button"
                onClick={generateAISuggestions}
                disabled={generatingAI}
                className="btn-outline text-sm flex items-center gap-2"
              >
                {generatingAI ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  'Generate with AI'
                )}
              </button>
            </div>
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold mb-2">Git Repository URL *</label>
          <input
            type="url"
            name="git_repo_url"
            value={formData.git_repo_url}
            onChange={handleChange}
            placeholder="https://github.com/username/repo.git"
            className="input-base"
            required
          />
          <p className="text-xs text-muted-foreground mt-1">
            The URL to your Git repository (GitHub, GitLab, Bitbucket, etc.)
          </p>
        </div>

        <div>
          <label className="block text-sm font-semibold mb-2">Branch</label>
          <input
            type="text"
            name="branch"
            value={formData.branch}
            onChange={handleChange}
            placeholder="main"
            className="input-base"
          />
          <p className="text-xs text-muted-foreground mt-1">
            The Git branch to deploy from
          </p>
        </div>

        {aiSuggestions && (
          <div className="p-4 border border-primary/20 bg-primary/5 rounded-lg space-y-3">
            <h3 className="font-semibold">AI Suggestions</h3>
            <div>
              <p className="text-xs text-muted-foreground mb-1">Build Command</p>
              <code className="text-sm bg-background p-2 block rounded font-mono">
                {aiSuggestions.buildCommand}
              </code>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-1">Start Command</p>
              <code className="text-sm bg-background p-2 block rounded font-mono">
                {aiSuggestions.startCommand}
              </code>
            </div>
          </div>
        )}

        <div className="flex gap-3 pt-4">
          <button
            type="submit"
            disabled={loading}
            className="btn-primary flex items-center justify-center gap-2 flex-1"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Creating...
              </>
            ) : (
              'Create Deployment'
            )}
          </button>
          <button
            type="button"
            onClick={() => router.back()}
            className="btn-outline"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
