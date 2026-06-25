'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Sparkles, Palette, Zap, Layers, Download, Share2,
  Trophy, Users, Calendar, Wand2, ChevronRight, Play,
} from 'lucide-react';

const features = [
  {
    icon: Palette,
    title: 'AI Brand Kit',
    description: 'Generate a complete visual identity — colors, typography, effects, and rules — in seconds.',
  },
  {
    icon: Layers,
    title: '36+ Poster Modules',
    description: 'Squad reveals, match fixtures, auction results, awards, and more — all one-click.',
  },
  {
    icon: Zap,
    title: 'Smart Rendering',
    description: 'Programmatic canvas engine guarantees pixel-perfect alignment every time.',
  },
  {
    icon: Wand2,
    title: 'AI Captions',
    description: 'Auto-generate Instagram, Facebook, WhatsApp, Twitter, and LinkedIn captions.',
  },
  {
    icon: Download,
    title: 'Multi-Format Export',
    description: 'PNG, JPEG, PDF, SVG, WebP — optimized for every social platform and print.',
  },
  {
    icon: Share2,
    title: 'Bulk Generator',
    description: 'Generate your entire tournament media kit with a single click.',
  },
];

const workflow = [
  { step: '01', title: 'Create Tournament', icon: Trophy },
  { step: '02', title: 'Upload Brand Assets', icon: Palette },
  { step: '03', title: 'Add Teams & Players', icon: Users },
  { step: '04', title: 'Run Events', icon: Calendar },
  { step: '05', title: 'One-Click Generate', icon: Sparkles },
];

export function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-white" />
          </div>
          <span className="font-bold text-lg tracking-tight">
            Media<span className="gradient-text">Studio</span>
          </span>
        </Link>
        <div className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
          <a href="#features" className="hover:text-foreground transition-colors">Features</a>
          <a href="#workflow" className="hover:text-foreground transition-colors">How It Works</a>
          <Link href="/marketplace" className="hover:text-foreground transition-colors">Themes</Link>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/dashboard" className="btn-secondary text-sm py-2 px-4">
            Dashboard
          </Link>
          <Link href="/dashboard/create" className="btn-primary text-sm py-2 px-4">
            Get Started
          </Link>
        </div>
      </div>
    </nav>
  );
}

export function Hero() {
  return (
    <section className="relative pt-32 pb-20 px-6 overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse-glow" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-pink-500/15 rounded-full blur-3xl animate-pulse-glow" style={{ animationDelay: '1s' }} />
      </div>

      <div className="max-w-7xl mx-auto text-center relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 text-sm mb-8">
            <Sparkles className="w-4 h-4 text-purple-400" />
            <span className="text-muted-foreground">The Canva of Sports Tournaments</span>
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6 leading-[0.95]">
            AI Tournament
            <br />
            <span className="gradient-text">Media Studio</span>
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
            Upload your tournament data once. Generate premium-quality posters, banners,
            social media posts, and branding assets automatically with AI.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/dashboard/create" className="btn-primary text-lg px-8 py-4">
              Start Creating <ChevronRight className="w-5 h-5" />
            </Link>
            <button className="btn-secondary text-lg px-8 py-4">
              <Play className="w-5 h-5" /> Watch Demo
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-20 relative"
        >
          <div className="gradient-border rounded-2xl p-1 max-w-5xl mx-auto">
            <div className="glass rounded-2xl overflow-hidden aspect-[16/9] relative">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-900/40 via-background to-pink-900/30" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center space-y-4">
                  <div className="text-6xl">🏏</div>
                  <p className="text-2xl font-bold gradient-text">Premier Cricket League 2026</p>
                  <p className="text-muted-foreground">AI-Generated Tournament Poster Preview</p>
                </div>
              </div>
              <div className="absolute bottom-4 left-4 right-4 flex gap-2">
                {['Squad', 'Fixture', 'Sold', 'MOTM', 'Champion'].map((label) => (
                  <div key={label} className="flex-1 glass rounded-lg py-2 text-xs font-medium text-center">
                    {label}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export function Features() {
  return (
    <section id="features" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Everything You Need to <span className="gradient-text">Brand Your Tournament</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            From AI brand kits to bulk poster generation — professional sports graphics without the design skills.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="glass-card hover:bg-white/[0.07] transition-all duration-300 group"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <feature.icon className="w-6 h-6 text-purple-400" />
              </div>
              <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Workflow() {
  return (
    <section id="workflow" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            From Data to <span className="gradient-text">Professional Graphics</span>
          </h2>
          <p className="text-muted-foreground text-lg">Five simple steps. Zero design effort.</p>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {workflow.map((item, i) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.15 }}
              viewport={{ once: true }}
              className="flex flex-col items-center text-center flex-1"
            >
              <div className="w-16 h-16 rounded-2xl glass flex items-center justify-center mb-4 glow-purple">
                <item.icon className="w-7 h-7 text-purple-400" />
              </div>
              <span className="text-xs text-purple-400 font-mono mb-1">{item.step}</span>
              <span className="font-semibold">{item.title}</span>
              {i < workflow.length - 1 && (
                <ChevronRight className="w-5 h-5 text-muted-foreground hidden md:block absolute" style={{ display: 'none' }} />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CTA() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <div className="glass-card glow-purple">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Transform Your Tournament Branding?
          </h2>
          <p className="text-muted-foreground mb-8 text-lg">
            Join tournament organizers who create entire media kits in minutes, not hours.
          </p>
          <Link href="/dashboard/create" className="btn-primary text-lg px-10 py-4">
            Create Your First Tournament <Sparkles className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-white/5 py-12 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-purple-400" />
          <span className="font-semibold">AI Tournament Media Studio</span>
        </div>
        <p className="text-sm text-muted-foreground">
          Integrates with KT Cricket Auction Platform
        </p>
        <p className="text-sm text-muted-foreground">
          &copy; 2026 Media Studio. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
