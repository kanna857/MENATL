
import React from 'react';
import Header from '@/components/Header';
import PersonalizedWorkoutPlanner from '@/components/PersonalizedWorkoutPlanner';
import MindfulnessTimer from '@/components/MindfulnessTimer';
import DailyHabitCoaching from '@/components/DailyHabitCoaching';
import WellnessChallenges from '@/components/WellnessChallenges';

const HealthHub = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-indigo-950 to-purple-950 relative overflow-hidden">
      {/* Advanced background effects */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-blue-600/20 via-transparent to-transparent"></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_var(--tw-gradient-stops))] from-purple-600/20 via-transparent to-transparent"></div>
        <div className="absolute inset-0 bg-[conic-gradient(from_0deg_at_50%_50%,_transparent_0deg,_rgba(99,102,241,0.1)_60deg,_transparent_120deg)] animate-pulse-glow"></div>
      </div>
      
      {/* Grid pattern overlay */}
      <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:50px_50px] opacity-30"></div>
      
      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-1 h-1 bg-blue-400 rounded-full animate-pulse opacity-60"></div>
        <div className="absolute top-1/3 right-1/3 w-0.5 h-0.5 bg-purple-400 rounded-full animate-pulse delay-1000 opacity-40"></div>
        <div className="absolute bottom-1/4 left-1/3 w-1.5 h-1.5 bg-indigo-400 rounded-full animate-pulse delay-500 opacity-50"></div>
        <div className="absolute top-2/3 right-1/4 w-0.5 h-0.5 bg-cyan-400 rounded-full animate-pulse delay-1500 opacity-60"></div>
        <div className="absolute bottom-1/3 right-2/3 w-1 h-1 bg-violet-400 rounded-full animate-pulse delay-2000 opacity-40"></div>
        <div className="absolute top-1/2 left-1/6 w-0.5 h-0.5 bg-emerald-400 rounded-full animate-pulse delay-3000 opacity-50"></div>
      </div>

      <Header />
      
      <div className="container mx-auto px-6 py-12 relative z-10">
        {/* Enhanced Header Section */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-4 mb-8">
            <div className="w-16 h-0.5 bg-gradient-to-r from-transparent via-blue-400 to-cyan-400 rounded-full"></div>
            <div className="w-4 h-4 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full animate-pulse relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full blur-sm opacity-60"></div>
            </div>
            <div className="w-16 h-0.5 bg-gradient-to-r from-cyan-400 via-blue-400 to-transparent rounded-full"></div>
          </div>
          
          <h1 className="text-6xl md:text-7xl font-black bg-gradient-to-r from-white via-blue-100 to-cyan-200 bg-clip-text text-transparent mb-8 tracking-tight">
            Health Nexus
          </h1>
          <p className="text-xl md:text-2xl text-slate-300 max-w-4xl mx-auto leading-relaxed font-light mb-8">
            Advanced biometric optimization and wellness orchestration platform powered by intelligent automation
          </p>
          
          <div className="flex justify-center items-center gap-6 mt-10">
            <div className="w-40 h-px bg-gradient-to-r from-transparent via-blue-400 to-transparent opacity-60"></div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full"></div>
              <div className="w-1 h-1 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full"></div>
              <div className="w-2 h-2 bg-gradient-to-r from-emerald-400 to-teal-400 rounded-full"></div>
            </div>
            <div className="w-40 h-px bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-60"></div>
          </div>
        </div>

        {/* Enhanced Grid Layout with advanced spacing */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {/* Row 1 - Enhanced with hover effects */}
          <div className="lg:col-span-1 group">
            <div className="transform transition-all duration-500 hover:scale-105 hover:-translate-y-2">
              <PersonalizedWorkoutPlanner />
            </div>
          </div>
          <div className="lg:col-span-1 group">
            <div className="transform transition-all duration-500 hover:scale-105 hover:-translate-y-2 delay-100">
              <MindfulnessTimer />
            </div>
          </div>
          <div className="lg:col-span-1 group">
            <div className="transform transition-all duration-500 hover:scale-105 hover:-translate-y-2 delay-200">
              <DailyHabitCoaching />
            </div>
          </div>

          {/* Row 2 - Wellness Features with enhanced presentation */}
          <div className="lg:col-span-3 group">
            <div className="transform transition-all duration-700 hover:scale-[1.02] hover:-translate-y-1">
              <WellnessChallenges />
            </div>
          </div>
        </div>

        {/* Advanced footer section */}
        <div className="mt-20 text-center">
          <div className="inline-flex items-center gap-4 opacity-60">
            <div className="w-8 h-px bg-gradient-to-r from-transparent to-slate-400"></div>
            <span className="text-slate-400 text-sm font-light tracking-wider">NEURAL OPTIMIZATION ACTIVE</span>
            <div className="w-8 h-px bg-gradient-to-l from-transparent to-slate-400"></div>
          </div>
        </div>
      </div>

      <style>{`
        .bg-grid-white\\/\\[0\\.02\\] {
          background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32' width='32' height='32' fill='none' stroke='rgb(255 255 255 / 0.02)'%3e%3cpath d='m0 .5h32m-32 8h32m-32 8h32m-32 8h32'/%3e%3cpath d='m.5 0v32m8-32v32m8-32v32m8-32v32'/%3e%3c/svg%3e");
        }
      `}</style>
    </div>
  );
};

export default HealthHub;
