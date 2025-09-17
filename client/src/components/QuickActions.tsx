import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Link } from 'wouter';
import { 
  Calculator, 
  Map, 
  BarChart3, 
  Activity,
  Zap,
  Target,
  TrendingUp,
  Users
} from 'lucide-react';

export function QuickActions() {
  const actions = [
    {
      icon: Calculator,
      title: 'Quick Calculate',
      description: 'Fast profit calculation',
      href: '/perfil?tab=calculator',
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'from-blue-500/10 to-cyan-500/10',
      borderColor: 'border-blue-500/20'
    },
    {
      icon: Map,
      title: 'Plan Run',
      description: 'Optimize your farming',
      href: '/perfil?tab=planner',
      color: 'from-green-500 to-emerald-500',
      bgColor: 'from-green-500/10 to-emerald-500/10',
      borderColor: 'border-green-500/20'
    },
    {
      icon: Activity,
      title: 'View Feed',
      description: 'See community activity',
      href: '/perfil?tab=activity',
      color: 'from-purple-500 to-pink-500',
      bgColor: 'from-purple-500/10 to-pink-500/10',
      borderColor: 'border-purple-500/20'
    },
    {
      icon: BarChart3,
      title: 'Analytics',
      description: 'Track your progress',
      href: '/perfil?tab=analytics',
      color: 'from-orange-500 to-red-500',
      bgColor: 'from-orange-500/10 to-red-500/10',
      borderColor: 'border-orange-500/20'
    }
  ];

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h3 className="text-2xl font-bold mb-2">Quick Actions</h3>
        <p className="text-muted-foreground">Jump to your most used features</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {actions.map((action, index) => {
          const Icon = action.icon;
          return (
            <Link key={index} href={action.href}>
              <Card className={`bg-gradient-to-br ${action.bgColor} border ${action.borderColor} hover:shadow-lg transition-all duration-300 cursor-pointer group`}>
                <CardContent className="p-6 text-center">
                  <div className={`inline-flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-r ${action.color} mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <h4 className="font-semibold mb-1">{action.title}</h4>
                  <p className="text-xs text-muted-foreground">{action.description}</p>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}