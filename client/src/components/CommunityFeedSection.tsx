import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ActivityStream } from './ActivityStream';
import { Link } from 'wouter';
import { Users, TrendingUp, ArrowRight, Activity } from 'lucide-react';

export function CommunityFeedSection() {
  return (
    <section className="py-16 bg-gradient-to-b from-muted/20 to-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-green-500/10 to-emerald-500/10 border border-green-500/20 mb-6">
            <Users className="h-4 w-4 text-green-500" />
            <span className="text-sm font-medium text-green-600">Live Community</span>
            <Activity className="h-4 w-4 text-emerald-500" />
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-foreground to-green-600 bg-clip-text text-transparent">
              Community Activity
            </span>
            <br />
            <span className="bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
              Live Feed
            </span>
          </h2>
          
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
            See what other players are farming right now. Get inspired by their strategies and share your own success!
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Feed Principal */}
          <div className="lg:col-span-2">
            <ActivityStream />
          </div>

          {/* Stats Sidebar */}
          <div className="space-y-6">
            <Card className="bg-gradient-to-br from-blue-500/5 to-purple-500/5 border-blue-500/20">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-blue-500" />
                  Live Stats
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Active Players</span>
                  <Badge variant="secondary" className="bg-green-500/20 text-green-600">
                    <Activity className="h-3 w-3 mr-1" />
                    Live
                  </Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Runs Today</span>
                  <span className="font-semibold text-green-600">24</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Total Tokens</span>
                  <span className="font-semibold text-blue-600">1.2M</span>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-purple-500/5 to-pink-500/5 border-purple-500/20">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg">Join the Community</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  Share your runs and see how you compare with other players!
                </p>
                <Link href="/perfil?tab=planner">
                  <Button className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:shadow-lg text-white">
                    Start Farming
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}