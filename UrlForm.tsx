
import React, { useState, useEffect } from 'react';
import { urlService } from '../services/urlService';
import { GlobalStats } from '../types';
import { BarChart3, MousePointer2, Link as LinkIcon } from 'lucide-react';

export const StatsSection: React.FC = () => {
  const [stats, setStats] = useState<GlobalStats | null>(null);

  useEffect(() => {
    const fetchStats = async () => {
      const data = await urlService.getStats();
      setStats(data);
    };
    fetchStats();
    // Refresh every 30 seconds
    const interval = setInterval(fetchStats, 30000);
    return () => clearInterval(interval);
  }, []);

  if (!stats) return null;

  return (
    <div className="max-w-6xl mx-auto mt-24 px-4 pb-24">
      <div className="text-center mb-16">
        <h2 className="text-3xl font-bold text-gray-900">Real-time statistics</h2>
        <p className="text-gray-500 mt-4">Monitoring global link performance as it happens.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          { icon: LinkIcon, label: 'Links Shortened', value: stats.totalLinks, color: 'text-blue-600', bg: 'bg-blue-50' },
          { icon: MousePointer2, label: 'Total Clicks', value: stats.totalClicks, color: 'text-purple-600', bg: 'bg-purple-50' },
          { icon: BarChart3, label: 'Uptime', value: '99.9%', color: 'text-orange-600', bg: 'bg-orange-50' }
        ].map((stat, i) => (
          <div key={i} className="bg-white p-8 rounded-3xl border border-gray-100 shadow-xl hover:shadow-2xl transition-all group">
            <div className={`${stat.bg} ${stat.color} w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
              <stat.icon size={28} />
            </div>
            <h3 className="text-gray-500 font-medium text-sm uppercase tracking-wider">{stat.label}</h3>
            <p className="text-4xl font-black text-gray-900 mt-2">{typeof stat.value === 'number' ? stat.value.toLocaleString() : stat.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
