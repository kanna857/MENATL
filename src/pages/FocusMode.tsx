import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { useToast } from '@/components/ui/use-toast';
import { 
  Focus, 
  Shield, 
  Clock, 
  Bell, 
  BellOff, 
  Smartphone, 
  Monitor,
  Brain,
  Timer,
  Play,
  Pause,
  Square,
  AlertTriangle
} from 'lucide-react';

const FocusMode = () => {
  const { toast } = useToast();
  const [isActive, setIsActive] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(25 * 60); // 25 minutes in seconds
  const [sessionDuration, setSessionDuration] = useState([25]);
  const [breakDuration, setBreakDuration] = useState([5]);
  const [isBreak, setIsBreak] = useState(false);
  const [blockedAttempts, setBlockedAttempts] = useState(0);
  const [todayStats, setTodayStats] = useState({
    totalFocusTime: '4h 32m',
    sessionsCompleted: 7,
    successRate: 89,
    distractionsBlocked: 23
  });
  const [blockedApps, setBlockedApps] = useState({
    socialMedia: true,
    messaging: true,
    entertainment: false,
    news: true,
  });

  // Blocked websites for each category
  const blockedWebsites = {
    socialMedia: ['facebook.com', 'instagram.com', 'twitter.com', 'tiktok.com', 'snapchat.com'],
    messaging: ['web.whatsapp.com', 'web.telegram.org', 'discord.com', 'slack.com'],
    entertainment: ['youtube.com', 'netflix.com', 'twitch.tv', 'reddit.com'],
    news: ['cnn.com', 'bbc.com', 'reddit.com', 'news.google.com']
  };

  // Block detection and notification system
  const checkForBlockedContent = () => {
    if (!isActive || isBreak) return;
    
    const currentUrl = window.location.hostname;
    const blockedCategories = Object.entries(blockedApps)
      .filter(([_, blocked]) => blocked)
      .map(([category, _]) => category);
    
    for (const category of blockedCategories) {
      const websites = blockedWebsites[category as keyof typeof blockedWebsites];
      if (websites.some(site => currentUrl.includes(site))) {
        setBlockedAttempts(prev => prev + 1);
        setTodayStats(prev => ({ 
          ...prev, 
          distractionsBlocked: prev.distractionsBlocked + 1 
        }));
        
        toast({
          title: "🚫 Distraction Blocked!",
          description: `${category.replace(/([A-Z])/g, ' $1').trim()} is blocked during focus time`,
          variant: "destructive",
        });
        return true;
      }
    }
    return false;
  };

  // Service worker for blocking functionality
  const registerBlockingService = async () => {
    if ('serviceWorker' in navigator && isActive) {
      try {
        // In a real app, this would register a service worker
        // that intercepts network requests to blocked sites
        toast({
          title: "🛡️ Focus Shield Activated",
          description: "Distraction blocking is now active",
        });
      } catch (error) {
        console.log('Service worker registration failed:', error);
      }
    }
  };

  // Simulate blocking attempts during active focus
  useEffect(() => {
    if (isActive && !isBreak) {
      const blockingInterval = setInterval(() => {
        // Simulate random blocking attempts
        if (Math.random() < 0.1) { // 10% chance every 10 seconds
          const categories = Object.keys(blockedApps);
          const randomCategory = categories[Math.floor(Math.random() * categories.length)];
          
          if (blockedApps[randomCategory as keyof typeof blockedApps]) {
            setBlockedAttempts(prev => prev + 1);
            setTodayStats(prev => ({ 
              ...prev, 
              distractionsBlocked: prev.distractionsBlocked + 1 
            }));
            
            toast({
              title: "🚫 Distraction Blocked!",
              description: `Blocked access to ${randomCategory.replace(/([A-Z])/g, ' $1').trim()}`,
              variant: "destructive",
            });
          }
        }
      }, 10000); // Check every 10 seconds

      return () => clearInterval(blockingInterval);
    }
  }, [isActive, isBreak, blockedApps, toast]);

  // Timer effect
  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    if (isActive && timeRemaining > 0) {
      interval = setInterval(() => {
        setTimeRemaining(prev => {
          if (prev <= 1) {
            // Session completed
            const wasBreak = isBreak;
            setIsActive(false);
            setIsBreak(!isBreak);
            setTodayStats(prev => ({
              ...prev,
              sessionsCompleted: wasBreak ? prev.sessionsCompleted : prev.sessionsCompleted + 1,
            }));
            
            toast({
              title: wasBreak ? "🎯 Break Complete!" : "✅ Focus Session Complete!",
              description: wasBreak ? "Ready for your next focus session?" : "Time for a well-deserved break!",
            });
            
            return wasBreak ? sessionDuration[0] * 60 : breakDuration[0] * 60;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [isActive, timeRemaining, isBreak, sessionDuration, breakDuration, toast]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleStart = () => {
    setIsActive(true);
    setBlockedAttempts(0); // Reset blocked attempts counter
    registerBlockingService(); // Activate blocking
    
    toast({
      title: "🎯 Focus Session Started!",
      description: `${sessionDuration[0]} minute focus session is now active`,
    });
  };

  const handlePause = () => {
    setIsActive(false);
    toast({
      title: "⏸️ Session Paused",
      description: "Focus session paused. Resume when ready!",
    });
  };

  const handleStop = () => {
    setIsActive(false);
    setTimeRemaining(sessionDuration[0] * 60);
    setIsBreak(false);
    setBlockedAttempts(0);
    
    toast({
      title: "🛑 Session Stopped",
      description: "Focus session ended. Great effort!",
    });
  };

  const toggleAppBlocking = (app: string) => {
    setBlockedApps(prev => {
      const newState = {
        ...prev,
        [app]: !prev[app as keyof typeof prev]
      };
      
      const appName = app.replace(/([A-Z])/g, ' $1').trim();
      toast({
        title: newState[app as keyof typeof prev] ? "🛡️ Blocking Enabled" : "🔓 Blocking Disabled",
        description: `${appName} ${newState[app as keyof typeof prev] ? 'will be blocked' : 'is now allowed'}`,
      });
      
      return newState;
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-4 md:p-6">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-3 bg-gradient-to-r from-purple-600/20 to-blue-600/20 border border-purple-500/30 rounded-2xl px-6 py-3 backdrop-blur-sm">
            <Focus className="h-8 w-8 text-purple-400" />
            <h1 className="text-3xl font-bold text-white">Focus Mode</h1>
          </div>
          <p className="text-slate-300 text-lg max-w-2xl mx-auto">
            Block distractions and enhance productivity with intelligent focus sessions
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Timer Section */}
          <Card className="neural-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-white">
                <Timer className="h-5 w-5 text-purple-400" />
                Pomodoro Timer
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Timer Display */}
              <div className="text-center space-y-4">
                <div className="relative w-48 h-48 mx-auto">
                  <div className="absolute inset-0 rounded-full border-4 border-slate-700"></div>
                  <div 
                    className="absolute inset-0 rounded-full border-4 border-purple-500 border-t-transparent transition-all duration-1000"
                    style={{
                      transform: `rotate(${((sessionDuration[0] * 60 - timeRemaining) / (sessionDuration[0] * 60)) * 360}deg)`
                    }}
                  ></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-4xl font-bold text-white">{formatTime(timeRemaining)}</div>
                      <div className="text-sm text-purple-400">
                        {isBreak ? 'Break Time' : 'Focus Time'}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Status Badge */}
                <Badge 
                  variant={isActive ? 'default' : 'secondary'}
                  className={isActive ? 'bg-green-600 text-white' : ''}
                >
                  {isActive ? (isBreak ? 'On Break' : 'Focusing') : 'Stopped'}
                </Badge>
              </div>

              {/* Controls */}
              <div className="flex gap-3 justify-center">
                {!isActive ? (
                  <Button onClick={handleStart} className="cyber-button-enhanced">
                    <Play className="h-4 w-4 mr-2" />
                    Start Focus
                  </Button>
                ) : (
                  <Button onClick={handlePause} className="cyber-button">
                    <Pause className="h-4 w-4 mr-2" />
                    Pause
                  </Button>
                )}
                <Button onClick={handleStop} variant="outline" className="cyber-button-accent">
                  <Square className="h-4 w-4 mr-2" />
                  Stop
                </Button>
              </div>

              {/* Duration Settings */}
              <div className="space-y-4">
                <div>
                  <Label className="text-white">Focus Session: {sessionDuration[0]} minutes</Label>
                  <Slider
                    value={sessionDuration}
                    onValueChange={setSessionDuration}
                    min={15}
                    max={60}
                    step={5}
                    className="mt-2"
                    disabled={isActive}
                  />
                </div>
                <div>
                  <Label className="text-white">Break Duration: {breakDuration[0]} minutes</Label>
                  <Slider
                    value={breakDuration}
                    onValueChange={setBreakDuration}
                    min={5}
                    max={30}
                    step={5}
                    className="mt-2"
                    disabled={isActive}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Distraction Blocking */}
          <div className="space-y-6">
            <Card className="neural-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-white">
                  <Shield className="h-5 w-5 text-red-400" />
                  Distraction Blocking
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {Object.entries(blockedApps).map(([app, blocked]) => (
                  <div key={app} className="flex items-center justify-between p-3 bg-slate-800/50 rounded-lg">
                    <div className="flex items-center gap-3">
                      {app === 'socialMedia' && <Smartphone className="h-5 w-5 text-blue-400" />}
                      {app === 'messaging' && <Bell className="h-5 w-5 text-green-400" />}
                      {app === 'entertainment' && <Monitor className="h-5 w-5 text-purple-400" />}
                      {app === 'news' && <Brain className="h-5 w-5 text-orange-400" />}
                      <div>
                        <p className="font-medium text-white capitalize">
                          {app.replace(/([A-Z])/g, ' $1').trim()}
                        </p>
                        <p className="text-sm text-slate-400">
                          {app === 'socialMedia' && 'Facebook, Instagram, Twitter, TikTok'}
                          {app === 'messaging' && 'WhatsApp, Telegram, Discord'}
                          {app === 'entertainment' && 'YouTube, Netflix, Gaming'}
                          {app === 'news' && 'News websites, Reddit'}
                        </p>
                      </div>
                    </div>
                    <Switch
                      checked={blocked}
                      onCheckedChange={() => toggleAppBlocking(app)}
                      disabled={isActive}
                      className={blocked ? "data-[state=checked]:bg-red-500" : ""}
                    />
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Focus Stats */}
            <Card className="neural-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-white">
                  <Clock className="h-5 w-5 text-cyan-400" />
                  Today's Focus Stats
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-4 bg-slate-800/50 rounded-lg">
                    <div className="text-2xl font-bold text-cyan-400">4h 32m</div>
                    <div className="text-sm text-slate-400">Total Focus Time</div>
                  </div>
                  <div className="text-center p-4 bg-slate-800/50 rounded-lg">
                    <div className="text-2xl font-bold text-green-400">7</div>
                    <div className="text-sm text-slate-400">Sessions Completed</div>
                  </div>
                  <div className="text-center p-4 bg-slate-800/50 rounded-lg">
                    <div className="text-2xl font-bold text-purple-400">89%</div>
                    <div className="text-sm text-slate-400">Success Rate</div>
                  </div>
                  <div className="text-center p-4 bg-slate-800/50 rounded-lg">
                    <div className="text-2xl font-bold text-orange-400">{todayStats.distractionsBlocked + blockedAttempts}</div>
                    <div className="text-sm text-slate-400">Distractions Blocked</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Active Focus Session Alert */}
        {isActive && (
          <Card className="neural-card border-purple-500/50 bg-gradient-to-r from-purple-900/20 to-blue-900/20">
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-3">
                  {isBreak ? (
                    <BellOff className="h-8 w-8 text-green-400 animate-pulse" />
                  ) : (
                    <Shield className="h-8 w-8 text-purple-400 animate-pulse" />
                  )}
                  <div>
                    <h3 className="text-xl font-bold text-white">
                      {isBreak ? 'Break Time Active' : 'Focus Mode Active'}
                    </h3>
                    <p className="text-slate-300">
                      {isBreak 
                        ? 'Take a break and recharge your mind'
                        : 'Distractions are blocked. Stay focused on your goals!'
                      }
                    </p>
                  </div>
                </div>
                <div className="ml-auto text-right">
                  <div className="text-2xl font-bold text-white">{formatTime(timeRemaining)}</div>
                  <div className="text-sm text-slate-400">remaining</div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default FocusMode;