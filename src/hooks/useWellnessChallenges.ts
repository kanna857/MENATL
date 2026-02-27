
import { useState, useEffect } from 'react';
import { Challenge } from '@/types/wellness';
import { useToast } from '@/hooks/use-toast';

export const useWellnessChallenges = () => {
  const [challenges, setChallenges] = useState<Challenge[]>([]);
  const { toast } = useToast();

  useEffect(() => {
    // Load existing challenges from localStorage
    const savedChallenges = localStorage.getItem('wellnessChallenges');
    if (savedChallenges) {
      setChallenges(JSON.parse(savedChallenges));
    } else {
      // Mock data for default challenges
      const defaultChallenges = [
        {
          id: '1',
          title: '30-Day Morning Routine',
          description: 'Build a consistent morning routine with 5 minutes of meditation and stretching',
          type: '30-day' as const,
          duration: '30 days',
          progress: 45,
          difficulty: 'Easy' as const,
          isJoined: true,
          startDate: '2025-01-01',
          endDate: '2025-01-30',
          rewards: ['Mindfulness Badge', '50 Wellness Points']
        },
        {
          id: '2',
          title: 'Summer Body Transformation',
          description: 'Get ready for summer with a comprehensive fitness and nutrition program',
          type: 'seasonal' as const,
          duration: '12 weeks',
          progress: 0,
          difficulty: 'Hard' as const,
          isJoined: false,
          startDate: '2025-03-01',
          endDate: '2025-05-31',
          rewards: ['Summer Champion Badge', '200 Wellness Points', 'Fitness Gear Discount']
        },
        {
          id: '3',
          title: 'Global Step Challenge',
          description: 'Join thousands worldwide to collectively walk around the Earth',
          type: 'community' as const,
          duration: '3 months',
          progress: 68,
          difficulty: 'Medium' as const,
          isJoined: false,
          startDate: '2025-01-15',
          endDate: '2025-04-15',
          rewards: ['Global Walker Badge', '100 Wellness Points']
        },
        {
          id: '4',
          title: 'TechCorp Wellness Initiative',
          description: 'Company-wide challenge to improve work-life balance and team health',
          type: 'corporate' as const,
          duration: '8 weeks',
          progress: 22,
          difficulty: 'Medium' as const,
          isJoined: true,
          startDate: '2025-01-08',
          endDate: '2025-03-05',
          rewards: ['Team Player Badge', 'Extra PTO Day', 'Wellness Stipend']
        },
        {
          id: '5',
          title: '30-Day Hydration Hero',
          description: 'Drink 8 glasses of water daily and track your hydration habits',
          type: '30-day' as const,
          duration: '30 days',
          progress: 0,
          difficulty: 'Easy' as const,
          isJoined: false,
          startDate: '2025-02-01',
          endDate: '2025-03-02',
          rewards: ['Hydration Hero Badge', '30 Wellness Points']
        },
        {
          id: '6',
          title: 'Winter Wellness Warrior',
          description: 'Stay active and boost immunity during the winter months',
          type: 'seasonal' as const,
          duration: '10 weeks',
          progress: 78,
          difficulty: 'Medium' as const,
          isJoined: true,
          startDate: '2024-12-01',
          endDate: '2025-02-10',
          rewards: ['Winter Warrior Badge', '150 Wellness Points']
        }
      ];
      setChallenges(defaultChallenges);
    }
  }, []);

  useEffect(() => {
    // Save challenges to localStorage whenever they change
    localStorage.setItem('wellnessChallenges', JSON.stringify(challenges));
  }, [challenges]);

  const joinChallenge = (challengeId: string) => {
    setChallenges(prev => prev.map(challenge => 
      challenge.id === challengeId 
        ? { ...challenge, isJoined: true }
        : challenge
    ));
    
    toast({
      title: "Challenge Joined!",
      description: "You've successfully joined the wellness challenge. Good luck!"
    });
  };

  const leaveChallenge = (challengeId: string) => {
    setChallenges(prev => prev.map(challenge => 
      challenge.id === challengeId 
        ? { ...challenge, isJoined: false }
        : challenge
    ));
    
    toast({
      title: "Challenge Left",
      description: "You've left the wellness challenge."
    });
  };

  const deleteChallenge = (challengeId: string) => {
    setChallenges(prev => prev.filter(challenge => challenge.id !== challengeId));
    
    toast({
      title: "Challenge Deleted",
      description: "The wellness challenge has been removed."
    });
  };

  const updateChallengeProgress = (challengeId: string, newProgress: number) => {
    setChallenges(prev => prev.map(challenge => 
      challenge.id === challengeId 
        ? { ...challenge, progress: newProgress }
        : challenge
    ));
    
    if (newProgress >= 100) {
      toast({
        title: "Challenge Completed! 🎉",
        description: "Congratulations! You've completed your wellness challenge!"
      });
    } else {
      toast({
        title: "Progress Updated!",
        description: `Your challenge progress has been updated to ${newProgress}%`
      });
    }
  };

  const createCustomChallenge = (title: string, description: string, difficulty: 'Easy' | 'Medium' | 'Hard') => {
    const today = new Date();
    const endDate = new Date(today);
    endDate.setDate(today.getDate() + 30);

    const newChallenge: Challenge = {
      id: Date.now().toString(),
      title,
      description,
      type: '30-day',
      duration: '30 days',
      progress: 0,
      difficulty,
      isJoined: true,
      startDate: today.toISOString().split('T')[0],
      endDate: endDate.toISOString().split('T')[0],
      rewards: ['Personal Achievement Badge', '75 Wellness Points'],
      isCustom: true
    };

    setChallenges(prev => [newChallenge, ...prev]);
    
    // Add to todo list
    window.dispatchEvent(new CustomEvent('goalAdded', {
      detail: {
        goal: `Complete ${title} challenge`,
        category: 'wellness'
      }
    }));

    toast({
      title: "Custom Challenge Created!",
      description: `Your "${title}" challenge has been created and added to your to-do list.`
    });
  };

  return {
    challenges,
    joinChallenge,
    leaveChallenge,
    deleteChallenge,
    createCustomChallenge,
    updateChallengeProgress
  };
};
