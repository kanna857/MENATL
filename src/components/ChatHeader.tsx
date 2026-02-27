import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Brain, Smile, Music, Zap, Activity } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const ChatHeader = () => {
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleMoodAnalysis = () => {
    navigate('/mood-tracker');
    toast({
      title: "Mood Analysis",
      description: "Opening Neural Emotion Scanner...",
    });
  };

  const handleNeuralHarmony = () => {
    navigate('/health-hub');
    toast({
      title: "Neural Harmony",
      description: "Accessing wellness optimization center...",
    });
  };

  const handleAIInsights = () => {
    navigate('/ai-core');
    toast({
      title: "AI Insights",
      description: "Connecting to AI Neural Core...",
    });
  };

  return (
    <>
      {/* Enhanced Chat Header */}
      <div className="text-center mb-8 md:mb-12 relative">
        <div className="relative inline-block mb-6 md:mb-8">
          <div className="w-20 h-20 md:w-32 md:h-32 mx-auto rounded-2xl md:rounded-3xl bg-gradient-to-br from-blue-500 via-purple-500 to-cyan-500 flex items-center justify-center relative neural-glow">
            <Brain className="w-10 h-10 md:w-16 md:h-16 text-white" />
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500 via-purple-500 to-cyan-500 rounded-2xl md:rounded-3xl blur-xl md:blur-2xl opacity-40 animate-pulse"></div>
          </div>
          {/* Floating particles around avatar - hidden on mobile */}
          <div className="hidden md:block absolute -top-4 -right-4 w-3 h-3 bg-cyan-400 rounded-full animate-float opacity-80"></div>
          <div className="hidden md:block absolute -bottom-6 -left-6 w-2 h-2 bg-purple-400 rounded-full animate-float opacity-60" style={{animationDelay: '1s'}}></div>
          <div className="hidden md:block absolute top-8 -left-8 w-1.5 h-1.5 bg-blue-400 rounded-full animate-float opacity-70" style={{animationDelay: '2s'}}></div>
        </div>
        
        <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold holographic-text mb-4 md:mb-6 text-shadow-glow px-2">
          Aura Neural Chat
        </h1>
        <p className="text-sm sm:text-base md:text-lg lg:text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed font-light px-4">
          Your advanced mental health companion powered by quantum AI algorithms. 
          Experience seamless emotional support and personalized wellness guidance.
        </p>
        
        {/* Status indicators */}
        <div className="flex flex-col sm:flex-row justify-center gap-3 md:gap-6 mt-6 md:mt-8 px-4">
          <div className="glass-morphism px-4 md:px-6 py-2 md:py-3 rounded-full border border-emerald-400/30">
            <div className="flex items-center justify-center gap-2 md:gap-3">
              <Activity className="w-4 h-4 md:w-5 md:h-5 text-emerald-400" />
              <span className="text-emerald-300 font-medium text-sm md:text-base">Neural Network Active</span>
            </div>
          </div>
          <div className="glass-morphism px-4 md:px-6 py-2 md:py-3 rounded-full border border-blue-400/30">
            <div className="flex items-center justify-center gap-2 md:gap-3">
              <div className="w-2 h-2 md:w-3 md:h-3 bg-blue-400 rounded-full animate-pulse"></div>
              <span className="text-blue-300 font-medium text-sm md:text-base">Quantum Processing</span>
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced Control Buttons */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-3 md:gap-6 mb-8 md:mb-12 px-4">
        <Button 
          variant="default" 
          size="sm" 
          className="cyber-button-enhanced px-4 md:px-8 py-2 md:py-4 text-sm md:text-lg w-full sm:w-auto"
          onClick={handleMoodAnalysis}
        >
          <Smile className="h-4 w-4 md:h-5 md:w-5 mr-2 md:mr-3" />
          Mood Analysis
        </Button>
        <Button 
          variant="default" 
          size="sm" 
          className="cyber-button-success px-4 md:px-8 py-2 md:py-4 text-sm md:text-lg w-full sm:w-auto"
          onClick={handleNeuralHarmony}
        >
          <Music className="h-4 w-4 md:h-5 md:w-5 mr-2 md:mr-3" />
          Neural Harmony
        </Button>
        <Button 
          variant="default" 
          size="sm" 
          className="cyber-button-accent px-4 md:px-8 py-2 md:py-4 text-sm md:text-lg w-full sm:w-auto"
          onClick={handleAIInsights}
        >
          <Zap className="h-4 w-4 md:h-5 md:w-5 mr-2 md:mr-3" />
          AI Insights
        </Button>
      </div>
    </>
  );
};

export default ChatHeader;
