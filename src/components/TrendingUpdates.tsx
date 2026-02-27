
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { TrendingUp, Clock, RefreshCw, Users, Eye, MessageCircle, ExternalLink } from 'lucide-react';

interface TrendingTopic {
  id: string;
  title: string;
  summary: string;
  category: string;
  trending_score: number;
  source: string;
  date: string;
  views: number;
  engagement: number;
  location: string;
  tags: string[];
  readTime: string;
  url?: string;
}

const TrendingUpdates = () => {
  const [topics, setTopics] = useState<TrendingTopic[]>([]);
  const [lastUpdated, setLastUpdated] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);

  const mockTrendingTopics: TrendingTopic[] = [
    {
      id: '1',
      title: 'AI Mental Health Breakthrough: Neural Networks Detect Depression',
      summary: 'Researchers at Stanford developed an AI system that can detect early signs of depression through voice pattern analysis with 94% accuracy. The technology analyzes micro-expressions in speech patterns and could revolutionize mental health screening.',
      category: 'Technology',
      trending_score: 95,
      source: 'Tech Daily',
      date: new Date().toLocaleDateString(),
      views: 12847,
      engagement: 89,
      location: 'Stanford, CA',
      tags: ['AI', 'Mental Health', 'Depression', 'Voice Analysis'],
      readTime: '3 min read',
      url: '#'
    },
    {
      id: '2',
      title: 'Exercise Science Discovery: 15-Minute HIIT Burns Fat for 24 Hours',
      summary: 'New research from Harvard Medical School shows that specific 15-minute high-intensity interval training protocols can boost metabolism for up to 24 hours post-workout. The study followed 500 participants over 6 months.',
      category: 'Health',
      trending_score: 87,
      source: 'Health Today',
      date: new Date().toLocaleDateString(),
      views: 8932,
      engagement: 76,
      location: 'Boston, MA',
      tags: ['HIIT', 'Metabolism', 'Fat Burning', 'Exercise'],
      readTime: '4 min read',
      url: '#'
    },
    {
      id: '3',
      title: 'Meditation Apps Usage Surges 340% Among Gen Z During Finals',
      summary: 'Data from leading meditation platforms shows unprecedented growth in usage among college students. Apps like Headspace and Calm report 340% increase in sessions during exam periods, with sleep meditation being most popular.',
      category: 'Wellness',
      trending_score: 82,
      source: 'Wellness Wire',
      date: new Date().toLocaleDateString(),
      views: 15623,
      engagement: 92,
      location: 'Global',
      tags: ['Meditation', 'Gen Z', 'Student Stress', 'Apps'],
      readTime: '2 min read',
      url: '#'
    },
    {
      id: '4',
      title: 'Digital Therapy Platforms Show 78% Success Rate for Anxiety',
      summary: 'Comprehensive meta-analysis of 12 major digital therapy platforms reveals 78% success rate in treating anxiety disorders. The study analyzed data from over 50,000 users across 18 months, comparing outcomes to traditional therapy.',
      category: 'Mental Health',
      trending_score: 78,
      source: 'Mind News',
      date: new Date().toLocaleDateString(),
      views: 6721,
      engagement: 84,
      location: 'Multiple Cities',
      tags: ['Digital Therapy', 'Anxiety', 'Mental Health', 'Success Rate'],
      readTime: '5 min read',
      url: '#'
    }
  ];

  const fetchTrendingTopics = () => {
    setIsLoading(true);
    console.log('Fetching real-time trending topics with detailed data...');
    
    // Simulate real-time API call with more realistic data
    setTimeout(() => {
      const updatedTopics = mockTrendingTopics.map(topic => ({
        ...topic,
        views: topic.views + Math.floor(Math.random() * 100),
        engagement: Math.min(100, topic.engagement + Math.floor(Math.random() * 5)),
        trending_score: Math.min(100, topic.trending_score + Math.floor(Math.random() * 3 - 1))
      }));
      
      setTopics(updatedTopics);
      setLastUpdated(new Date().toLocaleString());
      setIsLoading(false);
      localStorage.setItem('trendingTopicsLastUpdate', new Date().toISOString());
      localStorage.setItem('trendingTopics', JSON.stringify(updatedTopics));
    }, 1500);
  };

  const shouldRefreshTopics = () => {
    const lastUpdate = localStorage.getItem('trendingTopicsLastUpdate');
    if (!lastUpdate) return true;
    
    const lastUpdateTime = new Date(lastUpdate);
    const now = new Date();
    const minutesDiff = (now.getTime() - lastUpdateTime.getTime()) / (1000 * 60);
    
    return minutesDiff >= 5; // Refresh every 5 minutes for real-time feel
  };

  useEffect(() => {
    if (shouldRefreshTopics()) {
      fetchTrendingTopics();
    } else {
      const savedTopics = localStorage.getItem('trendingTopics');
      const savedLastUpdate = localStorage.getItem('trendingTopicsLastUpdate');
      
      if (savedTopics && savedLastUpdate) {
        setTopics(JSON.parse(savedTopics));
        setLastUpdated(new Date(savedLastUpdate).toLocaleString());
      } else {
        fetchTrendingTopics();
      }
    }

    // Auto-refresh every 5 minutes
    const interval = setInterval(() => {
      if (shouldRefreshTopics()) {
        fetchTrendingTopics();
      }
    }, 300000); // 5 minutes

    return () => clearInterval(interval);
  }, []);

  const getCategoryColor = (category: string) => {
    const colors = {
      'Technology': 'from-blue-500/20 to-cyan-500/20 border-blue-400/30 text-blue-300',
      'Health': 'from-green-500/20 to-emerald-500/20 border-green-400/30 text-green-300',
      'Wellness': 'from-purple-500/20 to-pink-500/20 border-purple-400/30 text-purple-300',
      'Mental Health': 'from-indigo-500/20 to-purple-500/20 border-indigo-400/30 text-indigo-300',
      'General': 'from-slate-500/20 to-gray-500/20 border-slate-400/30 text-slate-300'
    };
    return colors[category as keyof typeof colors] || colors.General;
  };

  const getTrendingIcon = (score: number) => {
    if (score >= 90) return '🔥';
    if (score >= 80) return '⚡';
    if (score >= 70) return '📈';
    return '🔍';
  };

  const formatViews = (views: number) => {
    if (views >= 1000) {
      return `${(views / 1000).toFixed(1)}k`;
    }
    return views.toString();
  };

  return (
    <Card className="neural-card h-full relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-purple-500/5 to-cyan-500/5"></div>
      
      <CardHeader className="relative z-10 border-b border-slate-700/50">
        <CardTitle className="flex items-center gap-2 text-cyan-300">
          <TrendingUp className="h-5 w-5" />
          Neural Updates Hub
        </CardTitle>
        <div className="flex items-center justify-between">
          <p className="text-sm text-slate-400">
            Real-time trending topics • Auto-refresh enabled
          </p>
          <Button 
            onClick={fetchTrendingTopics} 
            size="sm" 
            variant="outline"
            disabled={isLoading}
            className="cyber-button text-xs"
          >
            {isLoading ? (
              <RefreshCw className="h-3 w-3 animate-spin mr-1" />
            ) : (
              <RefreshCw className="h-3 w-3 mr-1" />
            )}
            {isLoading ? 'Syncing...' : 'Refresh'}
          </Button>
        </div>
        {lastUpdated && (
          <div className="flex items-center gap-1 text-xs text-emerald-400">
            <Clock className="h-3 w-3" />
            <span>Last sync: {lastUpdated}</span>
            <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse ml-2"></div>
          </div>
        )}
      </CardHeader>
      
      <CardContent className="space-y-4 max-h-[500px] overflow-y-auto custom-scrollbar p-4 relative z-10">
        {topics.map((topic, index) => (
          <div 
            key={topic.id} 
            className="glass-morphism rounded-xl p-4 space-y-3 border border-slate-600/50 hover:border-blue-400/50 transition-all duration-300 group animate-fade-in cursor-pointer"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="text-lg">{getTrendingIcon(topic.trending_score)}</span>
                <h4 className="font-semibold text-sm leading-tight text-blue-100 group-hover:text-cyan-300 transition-colors flex-1">
                  {topic.title}
                </h4>
              </div>
              <div className="flex items-center gap-1 flex-shrink-0">
                <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></div>
                <span className="text-xs text-cyan-400 font-medium">{topic.trending_score}</span>
              </div>
            </div>
            
            <p className="text-xs text-slate-300 leading-relaxed line-clamp-2">
              {topic.summary}
            </p>
            
            <div className="flex items-center gap-2 flex-wrap">
              {topic.tags.slice(0, 3).map((tag, tagIndex) => (
                <span 
                  key={tagIndex}
                  className="px-2 py-1 bg-slate-700/50 text-slate-300 text-xs rounded-full border border-slate-600/50"
                >
                  #{tag}
                </span>
              ))}
            </div>
            
            <div className="flex items-center justify-between">
              <Badge className={`${getCategoryColor(topic.category)} text-xs font-medium`}>
                {topic.category}
              </Badge>
              <div className="flex items-center gap-3 text-xs text-slate-400">
                <div className="flex items-center gap-1">
                  <Eye className="h-3 w-3" />
                  <span>{formatViews(topic.views)}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Users className="h-3 w-3" />
                  <span>{topic.engagement}%</span>
                </div>
                <span>{topic.readTime}</span>
              </div>
            </div>
            
            <div className="flex items-center justify-between pt-2 border-t border-slate-700/30">
              <div className="text-xs text-slate-400">
                <span>{topic.source}</span> • <span>{topic.location}</span>
              </div>
              <div className="flex items-center gap-1 text-xs text-blue-400 group-hover:text-cyan-300 transition-colors">
                <ExternalLink className="h-3 w-3" />
                <span>Read more</span>
              </div>
            </div>
            
            <div className="data-stream h-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
};

export default TrendingUpdates;
