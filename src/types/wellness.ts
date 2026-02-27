
export interface Challenge {
  id: string;
  title: string;
  description: string;
  type: '30-day' | 'seasonal' | 'community' | 'corporate';
  duration: string;
  progress: number;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  isJoined: boolean;
  startDate: string;
  endDate: string;
  rewards: string[];
  isCustom?: boolean;
}

export interface CustomChallengeForm {
  title: string;
  description: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
}
