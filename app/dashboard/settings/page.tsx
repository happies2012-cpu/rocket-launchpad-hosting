'use client';

import { useEffect, useState } from 'react';
import { Key, Copy, RefreshCw, AlertCircle } from 'lucide-react';

export default function SettingsPage() {
  const [user, setUser] = useState<any>(null);
  const [apiKeys, setApiKeys] = useState<any[]>([]);
  const [copied, setCopied] = useState<string | null>(null);
  const [showNewKeyForm, setShowNewKeyForm] = useState(false);
  const [newKeyName, setNewKeyName] = useState('');

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
    }
  }, []);

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  const generateNewKey = () => {
    if (!newKeyName.trim()) return;

    const newKey = `rlpad_${Math.random().toString(36).substr(2, 32)}`;
    setApiKeys([
      ...apiKeys,
      {
        id: Date.now().toString(),
        name: newKeyName,
        key: newKey,
        created_at: new Date().toISOString(),
        last_used: null,
      },
    ]);

    setNewKeyName('');
    setShowNewKeyForm(false);
  };

  const deleteKey = (id: string) => {
    setApiKeys(apiKeys.filter(k => k.id !== id));
  };

  return (
    <div className="p-6 sm:p-8 max-w-3xl">
      <h1 className="text-3xl font-bold mb-8">Settings</h1>

      {/* Profile Settings */}
      <section className="mb-8 border border-border rounded-lg p-6">
        <h2 className="text-xl font-bold mb-6">Profile</h2>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Full Name</label>
            <input
              type="text"
              value={user?.name || ''}
              className="input-base"
              disabled
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Email</label>
            <input
              type="email"
              value={user?.email || ''}
              className="input-base"
              disabled
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Subscription Tier</label>
            <div className="input-base flex items-center">
              <span className="capitalize font-semibold">{user?.subscription_tier || 'Free'}</span>
            </div>
          </div>
        </div>
      </section>

      {/* API Keys */}
      <section className="mb-8 border border-border rounded-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-bold flex items-center gap-2">
              <Key className="w-5 h-5" />
              API Keys
            </h2>
            <p className="text-sm text-muted-foreground mt-1">
              Use API keys to authenticate programmatic requests
            </p>
          </div>
        </div>

        {apiKeys.length === 0 && !showNewKeyForm && (
          <div className="text-center py-8 text-muted-foreground">
            <p className="mb-4">No API keys created yet</p>
            <button
              onClick={() => setShowNewKeyForm(true)}
              className="btn-outline"
            >
              Create API Key
            </button>
          </div>
        )}

        {showNewKeyForm && (
          <div className="mb-6 p-4 bg-muted rounded-lg space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">API Key Name</label>
              <input
                type="text"
                value={newKeyName}
                onChange={e => setNewKeyName(e.target.value)}
                placeholder="My API Key"
                className="input-base"
              />
            </div>
            <div className="flex gap-2">
              <button
                onClick={generateNewKey}
                disabled={!newKeyName.trim()}
                className="btn-primary flex-1"
              >
                Create Key
              </button>
              <button
                onClick={() => {
                  setShowNewKeyForm(false);
                  setNewKeyName('');
                }}
                className="btn-outline flex-1"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {apiKeys.length > 0 && (
          <div className="space-y-3">
            {apiKeys.map(key => (
              <div
                key={key.id}
                className="flex items-center justify-between p-4 bg-muted rounded-lg hover:border hover:border-border transition-colors"
              >
                <div className="flex-1">
                  <h3 className="font-semibold">{key.name}</h3>
                  <p className="text-xs text-muted-foreground">
                    Created {new Date(key.created_at).toLocaleDateString()}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => copyToClipboard(key.key, key.id)}
                    className="p-2 hover:bg-background rounded transition-colors"
                    title="Copy API key"
                  >
                    {copied === key.id ? (
                      <span className="text-xs font-medium text-green-600">Copied!</span>
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                  <button
                    onClick={() => deleteKey(key.id)}
                    className="px-3 py-1 text-sm text-destructive hover:bg-destructive/10 rounded transition-colors"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
            <button
              onClick={() => setShowNewKeyForm(true)}
              className="btn-outline w-full"
            >
              Create Another Key
            </button>
          </div>
        )}
      </section>

      {/* Environment Variables */}
      <section className="mb-8 border border-border rounded-lg p-6">
        <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
          <RefreshCw className="w-5 h-5" />
          Environment Variables
        </h2>
        <div className="p-4 bg-primary/5 border border-primary/20 rounded-lg">
          <p className="text-sm mb-3 flex items-start gap-2">
            <AlertCircle className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
            Manage environment variables in your deployment settings
          </p>
          <p className="text-xs text-muted-foreground">
            Environment variables are automatically injected into your application at build time and runtime
          </p>
        </div>
      </section>

      {/* Danger Zone */}
      <section className="border border-destructive/20 rounded-lg p-6 bg-destructive/5">
        <h2 className="text-xl font-bold text-destructive mb-6">Danger Zone</h2>
        <div className="space-y-4">
          <p className="text-sm text-foreground">
            These actions cannot be undone. Please proceed with caution.
          </p>
          <div>
            <h3 className="font-semibold mb-2">Delete Account</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Permanently delete your account and all associated data
            </p>
            <button className="btn-outline text-destructive border-destructive/30 hover:bg-destructive/10">
              Delete Account
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
