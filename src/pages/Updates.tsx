
import React from 'react';
import { TrendingUp, Zap, Activity, Globe, Brain } from 'lucide-react';
import TrendingUpdates from '@/components/TrendingUpdates';

const Updates = () => {
  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Enhanced background effects */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-indigo-950 to-purple-950"></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-cyan-600/20 via-transparent to-transparent animate-pulse-glow"></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_var(--tw-gradient-stops))] from-blue-600/20 via-transparent to-transparent animate-pulse-glow" style={{animationDelay: '1s'}}></div>
      </div>
      
      {/* Grid pattern */}
      <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:50px_50px] opacity-40"></div>
      
      {/* Floating neural particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-cyan-400 rounded-full animate-float opacity-60"></div>
        <div className="absolute top-1/3 right-1/3 w-1 h-1 bg-blue-400 rounded-full animate-float opacity-40" style={{animationDelay: '1000ms'}}></div>
        <div className="absolute bottom-1/4 left-1/3 w-3 h-3 bg-purple-400 rounded-full animate-float opacity-50" style={{animationDelay: '500ms'}}></div>
      </div>

      <div className="container mx-auto px-6 py-16 relative z-10">
        {/* Enhanced Hero Section */}
        <div className="text-center mb-20 relative">
          <div className="relative inline-block mb-8">
            <div className="w-28 h-28 mx-auto rounded-3xl bg-gradient-to-br from-cyan-500 via-blue-500 to-purple-500 flex items-center justify-center neural-glow">
              <Globe className="w-14 h-14 text-white" />
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500 via-blue-500 to-purple-500 rounded-3xl blur-2xl opacity-40 animate-pulse"></div>
            </div>
            {/* Orbiting elements */}
            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-8">
              <div className="w-4 h-4 bg-cyan-400 rounded-full animate-float opacity-70"></div>
            </div>
            <div className="absolute bottom-0 right-0 transform translate-x-4 translate-y-4">
              <div className="w-3 h-3 bg-purple-400 rounded-full animate-float opacity-60" style={{animationDelay: '1s'}}></div>
            </div>
          </div>

          <h1 className="text-6xl md:text-7xl font-bold holographic-text mb-8 text-shadow-glow">
            Neural Updates Hub
          </h1>
          <p className="text-2xl text-slate-300 max-w-4xl mx-auto mb-12 leading-relaxed font-light">
            Stay connected to the quantum stream of trending topics in health, technology, and wellness. 
            Real-time intelligence updated every 24 hours through our neural network.
          </p>
          
          {/* Status indicators */}
          <div className="flex justify-center gap-8 mb-16">
            <div className="glass-morphism px-8 py-4 rounded-full border border-emerald-400/30">
              <div className="flex items-center gap-3">
                <Activity className="w-6 h-6 text-emerald-400" />
                <span className="text-emerald-300 font-medium text-lg">Live Data Stream</span>
              </div>
            </div>
            <div className="glass-morphism px-8 py-4 rounded-full border border-cyan-400/30">
              <div className="flex items-center gap-3">
                <Brain className="w-6 h-6 text-cyan-400" />
                <span className="text-cyan-300 font-medium text-lg">AI Curated</span>
              </div>
            </div>
          </div>
          
          {/* Enhanced Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-16">
            <div className="neural-card group hover:scale-105 transition-all duration-500 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
              <div className="p-8 relative z-10">
                <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-blue-500/20 flex items-center justify-center">
                  <TrendingUp className="h-8 w-8 text-cyan-400" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">Real-Time Trends</h3>
                <p className="text-slate-300 leading-relaxed">
                  Access live trending topics across health, wellness, and technology sectors
                </p>
              </div>
              <div className="data-stream absolute bottom-0 left-0 w-full h-1 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </div>

            <div className="neural-card group hover:scale-105 transition-all duration-500 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 via-pink-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
              <div className="p-8 relative z-10">
                <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex items-center justify-center">
                  <Zap className="h-8 w-8 text-purple-400" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">Auto-Refresh</h3>
                <p className="text-slate-300 leading-relaxed">
                  Intelligent 24-hour refresh cycle ensures you never miss important updates
                </p>
              </div>
              <div className="data-stream absolute bottom-0 left-0 w-full h-1 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </div>

            <div className="neural-card group hover:scale-105 transition-all duration-500 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 via-green-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
              <div className="p-8 relative z-10">
                <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-emerald-500/20 to-green-500/20 flex items-center justify-center">
                  <Brain className="h-8 w-8 text-emerald-400" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">AI Curation</h3>
                <p className="text-slate-300 leading-relaxed">
                  Advanced neural algorithms curate the most relevant content for your interests
                </p>
              </div>
              <div className="data-stream absolute bottom-0 left-0 w-full h-1 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </div>
          </div>
        </div>

        {/* Enhanced Trending Updates Component */}
        <div className="relative">
          <div className="absolute -inset-4 bg-gradient-to-r from-cyan-600/20 via-blue-600/20 to-purple-600/20 rounded-3xl blur-2xl opacity-60"></div>
          <div className="relative">
            <TrendingUpdates />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Updates;
