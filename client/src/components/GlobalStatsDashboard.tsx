import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  TrendingUp, 
  Users, 
  Coins, 
  Map, 
  Clock, 
  Target,
  Zap,
  Activity
} from 'lucide-react';

interface GlobalStats {
  totalRuns: number;
  activeUsers: number;
  totalTokens: number;
  avgEfficiency: number;
  topMap: string;
  runsToday: number;
}

export function GlobalStatsDashboard() {
  const [stats, setStats] = useState<GlobalStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await fetch('/api/stats/community-metrics');
        const data = await response.json();
        
        if (data.success) {
          setStats({
            totalRuns: data.metrics.totalRuns || 0,
            activeUsers: data.metrics.uniquePlayers || 0,
            totalTokens: data.metrics.totalTokens || 0,
            avgEfficiency: data.metrics.avgEfficiency || 0,
            topMap: data.metrics.topMap || 'Medium Map',
            runsToday: data.metrics.runsToday || 0
          });
        }
      } catch (error) {
        console.error('Error fetching stats:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
    // Atualizar a cada 30 segundos
    const interval = setInterval(fetchStats, 30000);
    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return (
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <Card key={i} className="animate-pulse">
            <CardContent className="p-6">
              <div className="h-4 bg-muted rounded w-3/4 mb-2"></div>
              <div className="h-8 bg-muted rounded w-1/2"></div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  const statCards = [
    {
      icon: Activity,
      label: 'Total Runs',
      value: stats?.totalRuns.toLocaleString() || '0',
      color: 'text-blue-500',
      bgColor: 'from-blue-500/10 to-cyan-500/10',
      borderColor: 'border-blue-500/20'
    },
    {
      icon: Users,
      label: 'Active Players',
      value: stats?.activeUsers.toLocaleString() || '0',
      color: 'text-green-500',
      bgColor: 'from-green-500/10 to-emerald-500/10',
      borderColor: 'border-green-500/20'
    },
    {
      icon: Coins,
      label: 'Total Tokens',
      value: stats?.totalTokens ? `${(stats.totalTokens / 1000000).toFixed(1)}M` : '0',
      color: 'text-yellow-500',
      bgColor: 'from-yellow-500/10 to-orange-500/10',
      borderColor: 'border-yellow-500/20'
    },
    {
      icon: Target,
      label: 'Avg Efficiency',
      value: stats?.avgEfficiency ? `${(stats.avgEfficiency * 100).toFixed(1)}%` : '0%',
      color: 'text-purple-500',
      bgColor: 'from-purple-500/10 to-pink-500/10',
      borderColor: 'border-purple-500/20'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Main Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {statCards.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card 
              key={index}
              className={`bg-gradient-to-br ${stat.bgColor} border ${stat.borderColor} hover:shadow-lg transition-all duration-300`}
            >
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <Icon className={`h-5 w-5 ${stat.color}`} />
                  <Badge variant="outline" className="text-xs">
                    Live
                  </Badge>
                </div>
                <div className={`text-2xl font-bold ${stat.color} mb-1`}>
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground">
                  {stat.label}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Additional Info */}
      {stats && (
        <div className="grid md:grid-cols-2 gap-4">
          <Card className="bg-gradient-to-br from-indigo-500/5 to-blue-500/5 border-indigo-500/20">
            <CardContent className="p-6">
              <div className="flex items-center gap-3 mb-3">
                <Map className="h-5 w-5 text-indigo-500" />
                <span className="font-semibold">Most Popular Map</span>
              </div>
              <div className="text-2xl font-bold text-indigo-600">
                {stats.topMap}
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-emerald-500/5 to-green-500/5 border-emerald-500/20">
            <CardContent className="p-6">
              <div className="flex items-center gap-3 mb-3">
                <Clock className="h-5 w-5 text-emerald-500" />
                <span className="font-semibold">Runs Today</span>
              </div>
              <div className="text-2xl font-bold text-emerald-600">
                {stats.runsToday}
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}