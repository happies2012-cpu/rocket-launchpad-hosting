import { Navigation } from '@/components/nav';
import { ChevronRight, Code, BookOpen, Zap } from 'lucide-react';
import Link from 'next/link';

export default function DocsPage() {
  const sections = [
    {
      title: 'Getting Started',
      icon: Zap,
      items: [
        { title: 'Introduction', slug: 'getting-started/introduction' },
        { title: 'Quick Start', slug: 'getting-started/quick-start' },
        { title: 'Basic Deployment', slug: 'getting-started/basic-deployment' },
      ],
    },
    {
      title: 'API Reference',
      icon: Code,
      items: [
        { title: 'Authentication', slug: 'api/authentication' },
        { title: 'Deployments', slug: 'api/deployments' },
        { title: 'Webhooks', slug: 'api/webhooks' },
      ],
    },
    {
      title: 'CLI Tool',
      icon: Code,
      items: [
        { title: 'Installation', slug: 'cli/installation' },
        { title: 'Commands', slug: 'cli/commands' },
        { title: 'Configuration', slug: 'cli/configuration' },
      ],
    },
  ];

  return (
    <>
      <Navigation />
      <main className="flex-1">
        <div className="bg-primary/5 border-b border-border py-12">
          <div className="container">
            <h1 className="text-4xl font-bold mb-4">Documentation</h1>
            <p className="text-lg text-muted-foreground max-w-2xl">
              Learn how to use RocketLaunchpad to deploy your applications
            </p>
          </div>
        </div>

        <div className="container py-12">
          <div className="grid md:grid-cols-3 gap-8">
            {sections.map((section, i) => {
              const Icon = section.icon;
              return (
                <div key={i} className="border border-border rounded-lg p-6">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <h2 className="text-xl font-bold">{section.title}</h2>
                  </div>

                  <ul className="space-y-2">
                    {section.items.map((item, j) => (
                      <li key={j}>
                        <Link
                          href={`/docs/${item.slug}`}
                          className="flex items-center gap-2 text-primary hover:underline group"
                        >
                          {item.title}
                          <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          {/* Quick Examples */}
          <div className="mt-16 max-w-3xl">
            <h2 className="text-2xl font-bold mb-8">Quick Examples</h2>

            <div className="space-y-8">
              {[
                {
                  title: 'Deploy with CLI',
                  code: `rlpad login your-email@example.com
rlpad deploy my-app https://github.com/user/repo`,
                },
                {
                  title: 'API Example',
                  code: `curl -X POST https://api.rocketlaunchpad.dev/api/deployments \\
  -H "Authorization: Bearer YOUR_TOKEN" \\
  -H "Content-Type: application/json" \\
  -d '{
    "name": "my-app",
    "git_repo_url": "https://github.com/user/repo"
  }'`,
                },
              ].map((example, i) => (
                <div key={i} className="border border-border rounded-lg p-6">
                  <h3 className="font-semibold mb-4 flex items-center gap-2">
                    <Code className="w-5 h-5" />
                    {example.title}
                  </h3>
                  <pre className="bg-background rounded-lg p-4 overflow-x-auto text-sm font-mono">
                    <code>{example.code}</code>
                  </pre>
                </div>
              ))}
            </div>
          </div>

          {/* Help Section */}
          <div className="mt-16 p-8 bg-primary/5 border border-primary/20 rounded-lg text-center">
            <BookOpen className="w-12 h-12 text-primary mx-auto mb-4" />
            <h2 className="text-2xl font-bold mb-2">Need more help?</h2>
            <p className="text-muted-foreground mb-6">
              Join our community on Discord or reach out to our support team
            </p>
            <div className="flex gap-4 justify-center">
              <a href="https://discord.gg/rocket" className="btn-primary">
                Join Discord
              </a>
              <a href="mailto:support@rocketlaunchpad.dev" className="btn-outline">
                Email Support
              </a>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
