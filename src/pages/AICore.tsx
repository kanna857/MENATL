
import React from "react";
import AICoreHeartRate from "@/components/AICoreHeartRate";
import AICoreVoiceStress from "@/components/AICoreVoiceStress";
import AICoreFaceMoodDetection from "@/components/AICoreFaceMoodDetection";
import AICorePostureMonitoring from "@/components/AICorePostureMonitoring";
import { Brain, Cpu, Zap } from "lucide-react";

const AICore = () => {
  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Enhanced background effects specific to AI Core */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-violet-600/20 via-transparent to-transparent"></div>
        <div className="absolute inset-0 bg-[conic-gradient(from_180deg_at_50%_50%,_transparent_0deg,_rgba(139,69,190,0.1)_120deg,_transparent_240deg)] animate-pulse-glow"></div>
      </div>

      <div className="container mx-auto px-6 py-12 relative z-10">
        {/* Enhanced Header Section */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-4 mb-8">
            <div className="w-16 h-0.5 bg-gradient-to-r from-transparent via-violet-400 to-purple-400 rounded-full"></div>
            <div className="relative">
              <div className="w-6 h-6 bg-gradient-to-r from-violet-400 to-purple-400 rounded-full animate-pulse">
                <Brain className="w-4 h-4 text-white absolute top-1 left-1" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-r from-violet-400 to-purple-400 rounded-full blur-sm opacity-60"></div>
            </div>
            <div className="w-16 h-0.5 bg-gradient-to-r from-purple-400 via-violet-400 to-transparent rounded-full"></div>
          </div>

          <h1 className="text-6xl md:text-7xl font-black bg-gradient-to-r from-white via-violet-100 to-purple-200 bg-clip-text text-transparent mb-8 tracking-tight">
            AI Neural Core
          </h1>
          <p className="text-xl md:text-2xl text-slate-300 max-w-4xl mx-auto leading-relaxed font-light mb-8">
            Advanced artificial intelligence processing center with quantum-enhanced cognitive algorithms
          </p>

          <div className="flex justify-center items-center gap-6 mt-10">
            <div className="w-40 h-px bg-gradient-to-r from-transparent via-violet-400 to-transparent opacity-60"></div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-gradient-to-r from-violet-400 to-purple-400 rounded-full"></div>
              <Cpu className="w-4 h-4 text-violet-400" />
              <div className="w-2 h-2 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full"></div>
            </div>
            <div className="w-40 h-px bg-gradient-to-r from-transparent via-purple-400 to-transparent opacity-60"></div>
          </div>
        </div>

        {/* Enhanced status indicator */}
        <div className="flex justify-center mb-12">
          <div className="flex items-center gap-3 px-6 py-3 rounded-full bg-gradient-to-r from-emerald-500/20 to-green-500/20 border border-emerald-400/30 backdrop-blur-xl">
            <Zap className="w-4 h-4 text-emerald-400 animate-pulse" />
            <span className="text-emerald-300 font-medium tracking-wider">NEURAL MATRIX ACTIVE</span>
          </div>
        </div>

        {/* AI Core features grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <div className="transform transition-all duration-500 hover:scale-105 hover:-translate-y-2">
            <AICoreHeartRate />
          </div>
          <div className="transform transition-all duration-500 hover:scale-105 hover:-translate-y-2 delay-100">
            <AICoreVoiceStress />
          </div>
          <div className="transform transition-all duration-500 hover:scale-105 hover:-translate-y-2 delay-200">
            <AICoreFaceMoodDetection />
          </div>
          <div className="transform transition-all duration-500 hover:scale-105 hover:-translate-y-2 delay-300">
            <AICorePostureMonitoring />
          </div>
        </div>

        {/* Advanced footer section */}
        <div className="mt-20 text-center">
          <div className="inline-flex items-center gap-4 opacity-60">
            <div className="w-8 h-px bg-gradient-to-r from-transparent to-slate-400"></div>
            <span className="text-slate-400 text-sm font-light tracking-wider">QUANTUM PROCESSING ENABLED</span>
            <div className="w-8 h-px bg-gradient-to-l from-transparent to-slate-400"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AICore;
