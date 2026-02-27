import React, { useEffect, useState } from 'react';
import ChatHeader from '@/components/ChatHeader';
import ChatContainer from '@/components/ChatContainer';
import ChatInput from '@/components/ChatInput';
import { supabase } from '@/integrations/supabase/client';
import { detectTextEmotion } from '@/utils/textEmotionDetection';
import { getMentalHealthSuggestion } from '@/utils/mentalHealthSuggestions';

interface Medicine {
  name: string;
  genericName: string;
  dosage: string;
  frequency: string;
  duration: string;
  sideEffects: string[];
  precautions: string[];
  type: string;
  description: string;
  source: string;
}

const medicineDatabase: Record<string, Medicine[]> = {
  fever: [
    {
      name: 'Dolo 650',
      genericName: 'Paracetamol',
      dosage: '650mg',
      frequency: 'Every 6-8 hours',
      duration: '3-5 days',
      sideEffects: ['Nausea', 'Stomach upset', 'Liver damage with overdose'],
      precautions: ['Do not exceed 4000mg daily', 'Avoid alcohol'],
      type: 'Antipyretic',
      description: 'Trusted fever reducer that helps lower body temperature.',
      source: 'Indian Medicine Database'
    },
    {
      name: 'Crocin Advance',
      genericName: 'Paracetamol',
      dosage: '500mg',
      frequency: 'Every 4-6 hours',
      duration: '3-5 days',
      sideEffects: ['Mild nausea', 'Stomach discomfort'],
      precautions: ['Take with water', 'Do not exceed recommended dose'],
      type: 'Antipyretic',
      description: 'Fast-acting fever relief with advanced formulation.',
      source: 'Indian Medicine Database'
    }
  ],
  headache: [
    {
      name: 'Saridon',
      genericName: 'Paracetamol + Propyphenazone + Caffeine',
      dosage: '1 tablet',
      frequency: 'Every 6 hours',
      duration: '2-3 days',
      sideEffects: ['Drowsiness', 'Nausea', 'Stomach irritation'],
      precautions: ['Avoid with other caffeine products', 'Take with food'],
      type: 'Analgesic',
      description: 'Triple action formula for fast headache relief.',
      source: 'Indian Medicine Database'
    },
    {
      name: 'Disprin',
      genericName: 'Aspirin',
      dosage: '325mg',
      frequency: 'Every 4-6 hours',
      duration: '2-3 days',
      sideEffects: ['Stomach upset', 'Nausea', 'Heartburn'],
      precautions: ['Take with food', 'Avoid if allergic to aspirin'],
      type: 'Analgesic',
      description: 'Effective pain relief for headaches and body aches.',
      source: 'Indian Medicine Database'
    }
  ],
  cold: [
    {
      name: 'Sinarest',
      genericName: 'Paracetamol + Phenylephrine + Chlorpheniramine',
      dosage: '1 tablet',
      frequency: 'Every 8 hours',
      duration: '3-5 days',
      sideEffects: ['Drowsiness', 'Dry mouth', 'Dizziness'],
      precautions: ['Avoid driving', 'Do not exceed recommended dose'],
      type: 'Decongestant',
      description: 'Complete cold and flu relief formula.',
      source: 'Indian Medicine Database'
    }
  ],
  cough: [
    {
      name: 'Benadryl Cough Syrup',
      genericName: 'Diphenhydramine + Ammonium Chloride',
      dosage: '10ml',
      frequency: 'Every 6-8 hours',
      duration: '5-7 days',
      sideEffects: ['Drowsiness', 'Dry mouth', 'Blurred vision'],
      precautions: ['Avoid driving after taking', 'Shake well before use'],
      type: 'Antitussive',
      description: 'Effective cough suppressant for dry and wet cough.',
      source: 'Indian Medicine Database'
    }
  ],
  acidity: [
    {
      name: 'ENO',
      genericName: 'Sodium Bicarbonate + Citric Acid',
      dosage: '5g powder',
      frequency: 'As needed',
      duration: 'Until symptoms subside',
      sideEffects: ['Bloating', 'Gas', 'Temporary relief only'],
      precautions: ['Do not use for more than 2 weeks continuously'],
      type: 'Antacid',
      description: 'Fast relief from acidity and indigestion.',
      source: 'Indian Medicine Database'
    }
  ]
};

function searchLocalMedicines(query: string): Medicine[] {
  const normalizedQuery = query.toLowerCase().trim();

  // Check for exact matches first
  for (const [condition, medicines] of Object.entries(medicineDatabase)) {
    if (normalizedQuery.includes(condition)) {
      return medicines;
    }
  }

  // Check for partial matches
  const keywords = normalizedQuery.split(' ');
  for (const keyword of keywords) {
    for (const [condition, medicines] of Object.entries(medicineDatabase)) {
      if (condition.includes(keyword) || keyword.includes(condition)) {
        return medicines;
      }
    }
  }

  return [];
}

const Chat = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hello! I'm Aura, your AI-powered medical assistant. I can help you find information about medicines, symptoms, and health concerns. What would you like to know about today?",
      isBot: true,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);

  // One-time seeding of the medicine catalog (idempotent)
  useEffect(() => {
    const seeded = typeof window !== 'undefined' && localStorage.getItem('medicineCatalogSeeded');
    if (!seeded) {
      supabase.functions.invoke('seed-medicine-catalog', { body: {} })
        .then((res) => {
          console.log('Seeding result:', res.data);
          localStorage.setItem('medicineCatalogSeeded', '1');
        })
        .catch((e) => console.error('Seeding failed:', e));
    }
  }, []);

  const handleSendMessage = async (messageText: string) => {
    const emotion = detectTextEmotion(messageText);

    const newMessage = {
      id: messages.length + 1,
      text: messageText,
      isBot: false,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      emotion
    };

    setMessages(prev => [...prev, newMessage]);
    setIsLoading(true);

    try {
      // Use local medicine database as fallback
      let medicines: Medicine[] = [];

      try {
        // Try edge function first
        const { data, error } = await supabase.functions.invoke('fetch-medicine-data', {
          body: { query: messageText }
        });

        if (!error && data?.medicines) {
          medicines = data.medicines;
          console.log('Using edge function medicines:', medicines.length);
        } else {
          throw new Error('Edge function failed');
        }
      } catch (edgeFunctionError) {
        console.log('Edge function failed, using local database');
        medicines = searchLocalMedicines(messageText);
        console.log('Using local medicines:', medicines.length);
      }

      let botResponseText = '';

      if (medicines.length > 0) {
        botResponseText = `I found some relevant medicine information for you:\n\n`;

        medicines.forEach((medicine, index) => {
          botResponseText += `${index + 1}. **${medicine.name}** (${medicine.genericName})\n`;
          botResponseText += `   • Type: ${medicine.type}\n`;
          botResponseText += `   • Dosage: ${medicine.dosage}\n`;
          botResponseText += `   • Frequency: ${medicine.frequency}\n`;
          botResponseText += `   • Duration: ${medicine.duration}\n`;
          botResponseText += `   • Description: ${medicine.description}\n`;

          if (medicine.sideEffects.length > 0) {
            botResponseText += `   • Side Effects: ${medicine.sideEffects.join(', ')}\n`;
          }

          if (medicine.precautions.length > 0) {
            botResponseText += `   • Precautions: ${medicine.precautions.join(', ')}\n`;
          }

          botResponseText += `\n`;
        });

        botResponseText += `⚠️ **Important**: This information is for educational purposes only. Always consult with a healthcare professional before taking any medication.`;
      } else {
        botResponseText = `I understand you're asking about "${messageText}". While I don't have specific medicine information for that query, I recommend:\n\n1. Consulting with a healthcare professional\n2. Speaking with a pharmacist\n3. Calling your doctor's office\n\nIs there anything else about general health or common medications I can help you with?`;
      }

      // Prepend emotion-specific mental health suggestions in selected language
      const voiceLang = localStorage.getItem('voiceLang') || 'en-IN';
      const emotionSuggestion = getMentalHealthSuggestion(emotion, voiceLang);
      if (emotionSuggestion) {
        botResponseText = emotionSuggestion + botResponseText;
      }

      const botResponse = {
        id: messages.length + 2,
        text: botResponseText,
        isBot: true,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, botResponse]);
    } catch (error) {
      console.error('Error searching medicines:', error);

      const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
      const errorResponse = {
        id: messages.length + 2,
        text: `I'm sorry, I'm having trouble accessing the medicine database right now (${errorMessage}). Please try again in a moment, or consult with a healthcare professional for immediate medical advice.`,
        isBot: true,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, errorResponse]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Enhanced background effects with emerald theme */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-emerald-950 to-teal-950"></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-emerald-600/20 via-transparent to-transparent animate-pulse-glow"></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_var(--tw-gradient-stops))] from-teal-600/20 via-transparent to-transparent animate-pulse-glow" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:50px_50px] opacity-40"></div>

      <div className="container mx-auto px-3 md:px-6 py-6 md:py-12 max-w-6xl relative z-10">
        <ChatHeader />
        <ChatContainer messages={messages} isLoading={isLoading} />
        <ChatInput onSendMessage={handleSendMessage} isLoading={isLoading} />
      </div>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 8px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(30, 41, 59, 0.4);
          border-radius: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: linear-gradient(180deg, rgba(16, 185, 129, 0.6), rgba(20, 184, 166, 0.6));
          border-radius: 4px;
        }
      `}</style>
    </div>
  );
};

export default Chat;
