import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Trophy, 
  Star, 
  Target, 
  Zap, 
  Crown,
  Medal,
  Award,
  Flame
} from 'lucide-react';

interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: React.ComponentType<any>;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  unlocked: boolean;
  progress: number;
  maxProgress: number;
  reward?: string;
}

export function AchievementSystem() {
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [userStats, setUserStats] = useState({
    totalRuns: 0,
    totalTokens: 0,
    bestEfficiency: 0,
    streak: 0
  });

  useEffect(() => {
    // Simular dados do usuário (em produção, viria da API)
    setUserStats({
      totalRuns: 45,
      totalTokens: 125000,
      bestEfficiency: 0.85,
      streak: 7
    });

    // Definir conquistas
    const allAchievements: Achievement[] = [
      {
        id: 'first_run',
        title: 'First Steps',
        description: 'Complete your first farming run',
        icon: Target,
        rarity: 'common',
        unlocked: true,
        progress: 1,
        maxProgress: 1,
        reward: '100 XP'
      },
      {
        id: 'efficiency_master',
        title: 'Efficiency Master',
        description: 'Achieve 80%+ efficiency in a single run',
        icon: Zap,
        rarity: 'rare',
        unlocked: true,
        progress: 1,
        maxProgress: 1,
        reward: '500 XP'
      },
      {
        id: 'token_collector',
        title: 'Token Collector',
        description: 'Earn 100,000 total tokens',
        icon: Star,
        rarity: 'epic',
        unlocked: true,
        progress: 125000,
        maxProgress: 100000,
        reward: '1000 XP'
      },
      {
        id: 'streak_warrior',
        title: 'Streak Warrior',
        description: 'Farm for 7 consecutive days',
        icon: Flame,
        rarity: 'rare',
        unlocked: true,
        progress: 7,
        maxProgress: 7,
        reward: '750 XP'
      },
      {
        id: 'run_master',
        title: 'Run Master',
        description: 'Complete 100 farming runs',
        icon: Trophy,
        rarity: 'epic',
        unlocked: false,
        progress: 45,
        maxProgress: 100,
        reward: '2000 XP'
      },
      {
        id: 'legendary_farmer',
        title: 'Legendary Farmer',
        description: 'Earn 1,000,000 total tokens',
        icon: Crown,
        rarity: 'legendary',
        unlocked: false,
        progress: 125000,
        maxProgress: 1000000,
        reward: '5000 XP + Legendary Badge'
      }
    ];

    setAchievements(allAchievements);
  }, []);

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'common': return 'text-gray-500 border-gray-500/20 bg-gray-500/10';
      case 'rare': return 'text-blue-500 border-blue-500/20 bg-blue-500/10';
      case 'epic': return 'text-purple-500 border-purple-500/20 bg-purple-500/10';
      case 'legendary': return 'text-yellow-500 border-yellow-500/20 bg-yellow-500/10';
      default: return 'text-gray-500 border-gray-500/20 bg-gray-500/10';
    }
  };

  const getRarityIcon = (rarity: string) => {
    switch (rarity) {
      case 'common': return Medal;
      case 'rare': return Star;
      case 'epic': return Award;
      case 'legendary': return Crown;
      default: return Medal;
    }
  };

  const unlockedCount = achievements.filter(a => a.unlocked).length;
  const totalCount = achievements.length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h3 className="text-2xl font-bold mb-2 flex items-center justify-center gap-2">
          <Trophy className="h-6 w-6 text-yellow-500" />
          Achievements
        </h3>
        <p className="text-muted-foreground mb-4">
          {unlockedCount} of {totalCount} achievements unlocked
        </p>
        <div className="w-full bg-muted rounded-full h-2 mb-6">
          <div 
            className="bg-gradient-to-r from-yellow-500 to-orange-500 h-2 rounded-full transition-all duration-500"
            style={{ width: `${(unlockedCount / totalCount) * 100}%` }}
          ></div>
        </div>
      </div>

      {/* Achievements Grid */}
      <div className="grid md:grid-cols-2 gap-4">
        {achievements.map((achievement) => {
          const Icon = achievement.icon;
          const RarityIcon = getRarityIcon(achievement.rarity);
          const progressPercent = (achievement.progress / achievement.maxProgress) * 100;

          return (
            <Card 
              key={achievement.id}
              className={`border-2 transition-all duration-300 ${
                achievement.unlocked 
                  ? 'border-green-500/50 bg-green-500/5 hover:shadow-lg' 
                  : 'border-muted hover:border-primary/50'
              }`}
            >
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className={`p-3 rounded-full ${
                    achievement.unlocked 
                      ? 'bg-green-500/20 text-green-500' 
                      : 'bg-muted text-muted-foreground'
                  }`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h4 className={`font-semibold ${
                        achievement.unlocked ? 'text-green-600' : 'text-foreground'
                      }`}>
                        {achievement.title}
                      </h4>
                      <Badge 
                        variant="outline" 
                        className={`text-xs ${getRarityColor(achievement.rarity)}`}
                      >
                        <RarityIcon className="h-3 w-3 mr-1" />
                        {achievement.rarity}
                      </Badge>
                    </div>
                    
                    <p className="text-sm text-muted-foreground mb-3">
                      {achievement.description}
                    </p>
                    
                    {/* Progress Bar */}
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs text-muted-foreground">
                        <span>Progress</span>
                        <span>{achievement.progress} / {achievement.maxProgress}</span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full transition-all duration-500 ${
                            achievement.unlocked 
                              ? 'bg-gradient-to-r from-green-500 to-emerald-500' 
                              : 'bg-gradient-to-r from-primary to-blue-500'
                          }`}
                          style={{ width: `${Math.min(progressPercent, 100)}%` }}
                        ></div>
                      </div>
                    </div>
                    
                    {achievement.unlocked && achievement.reward && (
                      <div className="mt-3 p-2 bg-green-500/10 rounded-lg">
                        <p className="text-xs text-green-600 font-medium">
                          ✓ Reward: {achievement.reward}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}