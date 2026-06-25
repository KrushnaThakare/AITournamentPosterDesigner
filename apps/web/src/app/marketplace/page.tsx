'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Sparkles, Star, Download } from 'lucide-react';
import { MARKETPLACE_THEMES } from '@studio/shared';
import { Navbar, Footer } from '@/components/landing';

export default function MarketplacePage() {
  return (
    <main>
      <Navbar />
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Theme <span className="gradient-text">Marketplace</span>
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Hundreds of built-in styles. Create and sell your own themes.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {MARKETPLACE_THEMES.map((theme, i) => (
              <motion.div
                key={theme.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                viewport={{ once: true }}
                className="rounded-xl overflow-hidden glass group cursor-pointer hover:ring-2 hover:ring-purple-500/50 transition-all"
              >
                <div className="h-32 relative" style={{ background: theme.preview }}>
                  {theme.isPremium && (
                    <span className="absolute top-2 right-2 px-2 py-0.5 rounded-full text-xs bg-yellow-500/20 text-yellow-400 font-medium flex items-center gap-1">
                      <Star className="w-3 h-3" /> Pro
                    </span>
                  )}
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-sm">{theme.name}</h3>
                  <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{theme.description}</p>
                  <div className="flex items-center justify-between mt-3">
                    <span className="text-xs text-muted-foreground capitalize">{theme.category}</span>
                    <button className="text-xs text-purple-400 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Download className="w-3 h-3" /> Use
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/dashboard/create" className="btn-primary">
              <Sparkles className="w-4 h-4" /> Start with a Theme
            </Link>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
