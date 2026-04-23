import Link from 'next/link';
import { Navigation } from '@/components/nav';
import { Rocket, Zap, Lock, Code, BarChart3, Cpu } from 'lucide-react';

export default function Home() {
  return (
    <>
      <Navigation />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative py-20 sm:py-32 overflow-hidden bg-gradient-to-b from-primary/5 to-background">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto">
              <div className="inline-block mb-4 px-4 py-2 bg-primary/10 rounded-full">
                <span className="text-sm font-semibold text-primary">
                  Deploy faster than ever before
                </span>
              </div>
              <h1 className="text-5xl sm:text-6xl font-bold tracking-tight mb-6">
                Deploy Your Apps in Seconds
              </h1>
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                RocketLaunchpad is a production-ready hosting platform with AI-powered deployment
                configuration. Deploy from Git, scale with confidence, and pay only for what you use.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/register" className="btn-primary text-lg px-8 py-3">
                  Get Started Free
                </Link>
                <Link href="/pricing" className="btn-outline text-lg px-8 py-3">
                  View Pricing
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section className="py-16 sm:py-24 bg-background">
          <div className="container mx-auto px-4">
            <h2 className="text-4xl font-bold text-center mb-16">
              Everything You Need to Host
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  icon: <Zap className="w-8 h-8 text-primary" />,
                  title: 'Lightning Fast',
                  description: 'Global CDN and edge computing for blazing fast performance',
                },
                {
                  icon: <Code className="w-8 h-8 text-primary" />,
                  title: 'Git Integration',
                  description: 'Automatic deployments on every push with instant rollbacks',
                },
                {
                  icon: <Lock className="w-8 h-8 text-primary" />,
                  title: 'Enterprise Security',
                  description: 'SSL/TLS, DDoS protection, and compliance certifications included',
                },
                {
                  icon: <BarChart3 className="w-8 h-8 text-primary" />,
                  title: 'Analytics & Monitoring',
                  description: 'Real-time insights into performance, errors, and user behavior',
                },
                {
                  icon: <Cpu className="w-8 h-8 text-primary" />,
                  title: 'Auto Scaling',
                  description: 'Automatically scale based on traffic and resource usage',
                },
                {
                  icon: <Rocket className="w-8 h-8 text-primary" />,
                  title: 'AI-Powered Config',
                  description: 'Smart deployment configuration powered by AI',
                },
              ].map((feature, i) => (
                <div
                  key={i}
                  className="p-6 border border-border rounded-lg hover:border-primary/50 transition-colors"
                >
                  <div className="mb-4">{feature.icon}</div>
                  <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 sm:py-24 bg-primary/5">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-4xl font-bold mb-6">Ready to deploy?</h2>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Join thousands of developers using RocketLaunchpad for hosting
            </p>
            <Link href="/register" className="btn-primary text-lg px-8 py-3">
              Start Deploying Now
            </Link>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-background/50 py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="/pricing" className="hover:text-foreground">Pricing</Link></li>
                <li><Link href="/docs" className="hover:text-foreground">Docs</Link></li>
                <li><Link href="/blog" className="hover:text-foreground">Blog</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground">About</a></li>
                <li><a href="#" className="hover:text-foreground">Status</a></li>
                <li><a href="#" className="hover:text-foreground">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground">Privacy</a></li>
                <li><a href="#" className="hover:text-foreground">Terms</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Follow</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground">Twitter</a></li>
                <li><a href="#" className="hover:text-foreground">GitHub</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border pt-8 flex justify-between items-center">
            <p className="text-sm text-muted-foreground">© 2024 RocketLaunchpad. All rights reserved.</p>
            <p className="text-sm text-muted-foreground">Made with 🚀</p>
          </div>
        </div>
      </footer>
    </>
  );
}
