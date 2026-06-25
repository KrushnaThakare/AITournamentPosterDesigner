'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Link2, Download, CheckCircle, ArrowRight } from 'lucide-react';
import { DashboardLayout, DashboardHeader } from '@/components/dashboard/layout';
import { api } from '@/lib/api';

export default function IntegrationPage() {
  const [status, setStatus] = useState<Record<string, unknown> | null>(null);
  const [importing, setImporting] = useState(false);
  const [auctionId, setAuctionId] = useState('');
  const [imported, setImported] = useState<Record<string, unknown> | null>(null);

  useEffect(() => {
    api.integration.status()
      .then((data) => setStatus(data as Record<string, unknown>))
      .catch(() => setStatus(null));
  }, []);

  const handleImport = async () => {
    if (!auctionId) return;
    setImporting(true);
    try {
      const result = await api.integration.import(auctionId);
      setImported(result as Record<string, unknown>);
    } catch (err) {
      console.error(err);
      alert('Import failed');
    } finally {
      setImporting(false);
    }
  };

  const features = [
    'Import tournaments from LiveAuction',
    'Sync teams and player rosters',
    'Auto-map auction results to posters',
    'Real-time player sold/unsold triggers',
    'CricHeroes stats integration',
    'WhatsApp notification hooks',
  ];

  return (
    <DashboardLayout>
      <DashboardHeader
        title="LiveAuction Integration"
        subtitle="Connect with KT Cricket Auction platform"
      />

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="glass-card">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-xl bg-green-500/10 flex items-center justify-center">
              <Link2 className="w-6 h-6 text-green-400" />
            </div>
            <div>
              <h3 className="font-bold">KT Cricket Auction</h3>
              <p className="text-sm text-muted-foreground">
                Status: <span className="text-green-400 capitalize">{String(status?.status || 'checking...')}</span>
              </p>
            </div>
          </div>

          <div className="space-y-3 mb-6">
            {features.map((feature, i) => (
              <div key={i} className="flex items-center gap-2 text-sm">
                <CheckCircle className="w-4 h-4 text-green-400 flex-shrink-0" />
                {feature}
              </div>
            ))}
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">LiveAuction Tournament ID</label>
              <input
                type="text"
                value={auctionId}
                onChange={(e) => setAuctionId(e.target.value)}
                placeholder="Enter tournament ID from LiveAuction"
                className="w-full px-4 py-3 rounded-xl glass border border-white/10 focus:border-purple-500 focus:outline-none"
              />
            </div>
            <button
              onClick={handleImport}
              disabled={importing || !auctionId}
              className="btn-primary w-full disabled:opacity-50"
            >
              {importing ? 'Importing...' : <><Download className="w-4 h-4" /> Import Tournament</>}
            </button>
          </div>

          {imported && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 p-4 rounded-xl bg-green-500/10 border border-green-500/20"
            >
              <p className="text-sm text-green-400 font-medium">
                Imported: {String(imported.name)}
              </p>
              <a
                href={`/dashboard/tournament/${imported.id}`}
                className="text-sm text-purple-400 hover:underline flex items-center gap-1 mt-2"
              >
                Open tournament <ArrowRight className="w-3 h-3" />
              </a>
            </motion.div>
          )}
        </div>

        <div className="glass-card">
          <h3 className="font-bold mb-4">How Integration Works</h3>
          <div className="space-y-6">
            {[
              { step: '1', title: 'Connect API', desc: 'Set LIVE_AUCTION_API_URL in environment variables' },
              { step: '2', title: 'Import Data', desc: 'Pull tournament, teams, players, and auction results' },
              { step: '3', title: 'Auto-Generate', desc: 'Posters update automatically when auction events occur' },
              { step: '4', title: 'Publish', desc: 'Export and share across all social platforms' },
            ].map((item) => (
              <div key={item.step} className="flex gap-4">
                <div className="w-8 h-8 rounded-full bg-purple-500/20 flex items-center justify-center text-sm font-bold text-purple-400 flex-shrink-0">
                  {item.step}
                </div>
                <div>
                  <h4 className="font-semibold">{item.title}</h4>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
