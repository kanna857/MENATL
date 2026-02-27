
import React, { useEffect } from 'react';
import { Bot, Heart, Frown, Activity, Angry } from 'lucide-react';
import { useSosAlert } from '@/hooks/useSosAlert';

interface Message {
  id: number;
  text: string;
  isBot: boolean;
  timestamp: string;
  emotion?: string;
}

interface ChatMessageProps {
  message: Message;
}

const ChatMessage = ({ message }: ChatMessageProps) => {
  const { triggerSos } = useSosAlert();

  // Trigger SOS when a distressing emotion is detected in user-sent messages
  useEffect(() => {
    if (!message.isBot && (message.emotion === 'angry' || message.emotion === 'sad')) {
      triggerSos(
        'Distress detected in Neural Chat',
        `User expressed emotion: ${message.emotion}`
      );
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [message.emotion]);

  const getEmotionBadge = (emotion?: string) => {
    if (!emotion || emotion === 'neutral' || message.isBot) return null;

    switch (emotion) {
      case 'happy':
        return <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-green-500/20 text-green-300 border border-green-500/30 text-[10px] uppercase font-bold tracking-wider ml-2"><Heart className="w-3 h-3" /> Positive</span>;
      case 'sad':
        return <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/30 text-[10px] uppercase font-bold tracking-wider ml-2"><Frown className="w-3 h-3" /> Depressed</span>;
      case 'anxious':
        return <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-orange-500/20 text-orange-300 border border-orange-500/30 text-[10px] uppercase font-bold tracking-wider ml-2"><Activity className="w-3 h-3 animate-pulse" /> Anxious</span>;
      case 'angry':
        return <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-red-500/20 text-red-300 border border-red-500/30 text-[10px] uppercase font-bold tracking-wider ml-2"><Angry className="w-3 h-3" /> Aggravated</span>;
      default:
        return null;
    }
  };

  return (
    <div
      className={`flex ${message.isBot ? 'justify-start' : 'justify-end'} animate-fade-in`}
    >
      <div
        className={`max-w-xl px-4 py-3 sm:px-6 sm:py-4 rounded-2xl relative ${message.isBot
          ? 'border border-violet-400/30 bg-gradient-to-br from-violet-900/30 via-purple-800/30 to-violet-900/30 backdrop-blur-sm text-violet-100'
          : 'bg-gradient-to-r from-violet-600 via-fuchsia-600 to-violet-700 text-white shadow-2xl shadow-violet-500/20'
          }`}
      >
        {message.isBot && (
          <div className="absolute -left-3 top-1/2 transform -translate-y-1/2">
            <div className="w-6 h-6 bg-gradient-to-br from-violet-500 to-purple-500 rounded-full flex items-center justify-center">
              <Bot className="w-3 h-3 text-white" />
            </div>
          </div>
        )}

        <div className="text-base leading-relaxed font-medium whitespace-pre-line">{message.text}</div>
        <div className={`text-xs mt-3 ${message.isBot ? 'text-violet-200/80' : 'text-white/90'} font-medium flex items-center`}>
          {message.timestamp}
          {getEmotionBadge(message.emotion)}
        </div>

        {/* Subtle glow effect */}
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-violet-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"></div>
      </div>
    </div>
  );
};

export default ChatMessage;
