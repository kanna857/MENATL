
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Brain } from 'lucide-react';
import ChatMessage from './ChatMessage';

interface Message {
  id: number;
  text: string;
  isBot: boolean;
  timestamp: string;
}

interface ChatContainerProps {
  messages: Message[];
  isLoading: boolean;
}

const ChatContainer = ({ messages, isLoading }: ChatContainerProps) => {
  return (
    <Card className="neural-card mb-8 relative overflow-hidden group">
      <div className="absolute inset-0 bg-gradient-to-br from-violet-500/5 via-fuchsia-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
      
      <CardContent className="h-[50vh] sm:h-[60vh] md:h-[500px] flex flex-col p-3 sm:p-4 md:p-8 relative z-10">
        {/* Messages */}
        <div className="flex-1 overflow-y-auto space-y-4 md:space-y-6 pr-2 md:pr-4 custom-scrollbar">
          {messages.map((msg) => (
            <ChatMessage key={msg.id} message={msg} />
          ))}
          
          {/* Loading indicator */}
          {isLoading && (
            <div className="flex justify-start animate-fade-in">
              <div className="neural-card border-violet-400/30 text-white px-6 py-4 rounded-2xl relative max-w-xl">
                <div className="absolute -left-3 top-1/2 transform -translate-y-1/2">
                  <div className="w-6 h-6 bg-gradient-to-br from-violet-500 to-purple-500 rounded-full flex items-center justify-center">
                    <Brain className="w-3 h-3 text-white" />
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-fuchsia-400"></div>
                  <span className="text-white font-semibold brightness-125">Analyzing your request...</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default ChatContainer;
