
import React from 'react';
import { Cpu, Zap, Shield, Activity } from 'lucide-react';
import { SidebarTrigger } from '@/components/ui/sidebar';

const Header = () => {
  return (
    <header className="neural-card border-b border-slate-700/50 sticky top-0 z-50 relative overflow-hidden">
      {/* Advanced background effects */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-indigo-950/95 to-purple-950/95 backdrop-blur-xl"></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_left,_var(--tw-gradient-stops))] from-blue-600/15 via-transparent to-transparent"></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_right,_var(--tw-gradient-stops))] from-purple-600/15 via-transparent to-transparent"></div>
      </div>
      
      {/* Animated scan line */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent animate-pulse"></div>
      
      <div className="flex items-center gap-2 sm:gap-4 px-3 sm:px-6 py-3 sm:py-4 relative z-10">
        <div className="relative group">
          <SidebarTrigger className="p-2 rounded-lg transition-all duration-300 text-slate-300 hover:text-blue-100" />
        </div>
        
        <div className="flex-1 flex items-center gap-2 sm:gap-4 min-w-0">
          <div className="relative neural-glow flex-shrink-0">
            <div className="p-2 sm:p-3 rounded-xl neural-card border border-cyan-400/30">
              <Cpu className="w-4 h-4 sm:w-6 sm:h-6 text-cyan-300" />
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/20 to-blue-400/20 rounded-xl animate-pulse"></div>
            </div>
          </div>
          
          <div className="flex flex-col min-w-0 flex-1">
            <h2 className="text-lg sm:text-2xl font-bold holographic-text text-shadow-glow truncate">
              Neural Interface System
            </h2>
            <div className="flex items-center gap-2 sm:gap-3 mt-1">
              <Zap className="w-3 h-3 sm:w-4 sm:h-4 text-cyan-400 animate-pulse flex-shrink-0" />
              <span className="text-xs sm:text-sm text-cyan-300 font-medium tracking-wider truncate">AI CORE ACTIVE</span>
              <div className="w-px h-3 sm:h-4 bg-slate-600 hidden sm:block"></div>
              <Activity className="w-2 h-2 sm:w-3 sm:h-3 text-emerald-400 hidden sm:block" />
              <span className="text-xs text-emerald-300 font-medium hidden sm:block">QUANTUM SYNC</span>
            </div>
          </div>
        </div>
        
        <div className="hidden lg:flex items-center gap-4">
          <div className="glass-morphism px-4 py-2 rounded-full border border-emerald-400/30">
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-emerald-400" />
              <span className="text-sm text-emerald-300 font-medium tracking-wider">SECURE</span>
            </div>
          </div>
          
          <div className="glass-morphism px-4 py-2 rounded-full border border-blue-400/30">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
              <span className="text-sm text-blue-300 font-medium tracking-wider">ONLINE</span>
            </div>
          </div>
        </div>
      </div>
      
      {/* Bottom glow line */}
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-blue-400/30 via-purple-400/30 to-transparent"></div>
      
      {/* Data stream effect */}
      <div className="data-stream absolute bottom-0 left-0 w-full h-0.5"></div>
    </header>
  );
};

export default Header;
