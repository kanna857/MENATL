
import React, { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Send, Mic, MicOff, Sparkles, Globe } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const LANGUAGES = [
  { label: 'English', code: 'en-IN', flag: '🇬🇧' },
  { label: 'తెలుగు', code: 'te-IN', flag: '🇮🇳' },
  { label: 'தமிழ்', code: 'ta-IN', flag: '🇮🇳' },
  { label: 'ಕನ್ನಡ', code: 'kn-IN', flag: '🇮🇳' },
  { label: 'മലയാളം', code: 'ml-IN', flag: '🇮🇳' },
];

interface ChatInputProps {
  onSendMessage: (message: string) => void;
  isLoading: boolean;
}

export default function ChatInput({ onSendMessage, isLoading }: ChatInputProps) {
  const [message, setMessage] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [selectedLang, setSelectedLang] = useState(
    () => LANGUAGES.find(l => l.code === (localStorage.getItem('voiceLang') || 'en-IN')) || LANGUAGES[0]
  );
  const { toast } = useToast();

  // Keep recognition instance in a ref so we can stop it programmatically
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    // Initialize SpeechRecognition
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = selectedLang.code;

      recognition.onstart = () => {
        setIsListening(true);
      };

      recognition.onresult = (event: any) => {
        let currentTranscript = '';
        for (let i = event.resultIndex; i < event.results.length; ++i) {
          if (event.results[i].isFinal) {
            currentTranscript += event.results[i][0].transcript;
          }
        }

        // Append finalized transcriptions to the existing input explicitly
        if (currentTranscript) {
          setMessage((prev) => (prev ? prev + ' ' + currentTranscript : currentTranscript));
        }
      };

      recognition.onerror = (event: any) => {
        console.error("Speech recognition error", event.error);
        setIsListening(false);
        if (event.error === 'not-allowed') {
          toast({
            title: "Microphone Access Denied",
            description: "Please allow microphone permissions if you wish to use voice input.",
            variant: "destructive"
          });
        }
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = recognition;
    } else {
      console.warn("Speech recognition not supported in this browser.");
    }

    return () => {
      // Cleanup
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    };
  }, [toast, selectedLang]);

  const handleSendMessage = () => {
    if (!message.trim() || isLoading) return;
    onSendMessage(message);
    setMessage('');

    // Stop recording if active when sending
    if (isListening && recognitionRef.current) {
      recognitionRef.current.stop();
    }
  };

  const toggleListening = () => {
    if (!recognitionRef.current) {
      toast({
        title: "Voice Not Supported",
        description: "Your browser does not support the Web Speech API.",
        variant: "destructive"
      });
      return;
    }

    if (!isListening) {
      try {
        recognitionRef.current.lang = selectedLang.code;
        recognitionRef.current.start();
        toast({
          title: `🎤 Voice Input Active — ${selectedLang.label}`,
          description: `Listening in ${selectedLang.label}. Speak naturally.`,
        });
      } catch (err) {
        console.error(err);
      }
    } else {
      recognitionRef.current.stop();
      toast({
        title: "Voice Input Stopped",
        description: "Neural voice recognition deactivated.",
      });
    }
  };

  const handleLangChange = (lang: typeof LANGUAGES[0]) => {
    setSelectedLang(lang);
    localStorage.setItem('voiceLang', lang.code);
    if (isListening && recognitionRef.current) {
      recognitionRef.current.stop();
    }
  };

  return (
    <div className="relative overflow-hidden rounded-2xl border border-emerald-500/30 bg-gradient-to-br from-emerald-900/20 via-teal-800/20 to-emerald-900/20 backdrop-blur-xl shadow-2xl p-4 sm:p-6 transition-all duration-300">
      {/* Active listening glow effect */}
      {isListening && (
        <div className="absolute inset-0 bg-gradient-to-r from-red-500/10 via-rose-500/10 to-red-500/10 animate-pulse pointer-events-none -z-10"></div>
      )}

      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6 mb-4 relative z-10">
        <Badge className="bg-gradient-to-r from-emerald-500/20 to-teal-500/20 text-emerald-300 border border-emerald-400/30 px-3 sm:px-4 py-1 sm:py-2 text-xs sm:text-sm font-medium">
          <div className={`w-2 h-2 ${isListening ? 'bg-red-500' : 'bg-emerald-400'} rounded-full mr-2 animate-pulse`}></div>
          <span className="truncate">{isListening ? `Listening in ${selectedLang.label}...` : 'Neural Medicine AI Active'}</span>
        </Badge>

        {/* Language Selector */}
        <div className="flex items-center gap-2">
          <Globe className="h-4 w-4 text-emerald-400" />
          <select
            value={selectedLang.code}
            onChange={(e) => {
              const lang = LANGUAGES.find(l => l.code === e.target.value);
              if (lang) handleLangChange(lang);
            }}
            className="bg-slate-800 text-emerald-300 border border-emerald-500/30 rounded-lg px-2 py-1 text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-emerald-400"
          >
            {LANGUAGES.map(lang => (
              <option key={lang.code} value={lang.code}>
                {lang.flag} {lang.label}
              </option>
            ))}
          </select>
        </div>

        <Button
          variant="outline"
          size="sm"
          onClick={toggleListening}
          className={`px-3 sm:px-4 py-2 text-xs sm:text-sm rounded-xl border transition-all duration-300 ${isListening
            ? 'border-red-400/50 text-red-300 bg-red-500/10 hover:bg-red-500/20 shadow-[0_0_15px_rgba(239,68,68,0.3)]'
            : 'border-emerald-400/50 text-emerald-300 bg-emerald-500/10 hover:bg-emerald-500/20'
            }`}
        >
          {isListening ? <MicOff className="h-3 w-3 sm:h-4 sm:w-4 mr-2 animate-pulse" /> : <Mic className="h-3 w-3 sm:h-4 sm:w-4 mr-2" />}
          <span className="hidden sm:inline">{isListening ? `Listening (${selectedLang.label})` : 'Voice Input'}</span>
          <span className="sm:hidden">{isListening ? 'Listening' : 'Voice'}</span>
        </Button>
      </div>

      <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 relative z-10">
        <div className="flex-1 relative">
          <Input
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Ask about medicines, symptoms, or health concerns..."
            onKeyPress={(e) => e.key === 'Enter' && !isLoading && handleSendMessage()}
            disabled={isLoading}
            className={`border-emerald-600/30 bg-emerald-800/20 text-emerald-100 placeholder-emerald-400/70 text-sm sm:text-base py-3 sm:py-4 px-4 sm:px-6 pr-12 sm:pr-16 rounded-xl transition-all duration-300 ${isListening ? 'border-red-400/50 ring-1 ring-red-400/50' : 'focus:border-emerald-400/60 focus:ring-emerald-400/20'}`}
          />
          <div className="absolute right-3 sm:right-4 top-1/2 transform -translate-y-1/2">
            <Sparkles className={`w-4 h-4 sm:w-5 sm:h-5 ${isListening ? 'text-red-400 animate-pulse' : 'text-emerald-400 opacity-60'}`} />
          </div>
        </div>

        <Button
          onClick={handleSendMessage}
          className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white px-6 sm:px-8 py-3 sm:py-4 text-sm sm:text-base font-medium rounded-xl transition-all duration-300 shadow-lg hover:shadow-emerald-500/25 disabled:opacity-50"
          disabled={!message.trim() || isLoading}
        >
          <Send className="h-4 w-4 sm:h-5 sm:w-5 mr-2" />
          <span className="hidden sm:inline">Send</span>
          <span className="sm:hidden">Send</span>
        </Button>
      </div>
    </div>
  );
}
