
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Trophy } from 'lucide-react';
import { useWellnessChallenges } from '@/hooks/useWellnessChallenges';
import CustomChallengeForm from './CustomChallengeForm';
import ChallengeCard from './ChallengeCard';

const WellnessChallenges = () => {
  const [activeTab, setActiveTab] = useState('30-day');
  const { challenges, joinChallenge, leaveChallenge, deleteChallenge, createCustomChallenge, updateChallengeProgress } = useWellnessChallenges();

  const filteredChallenges = challenges.filter(challenge => challenge.type === activeTab);

  return (
    <Card className="h-full">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Trophy className="h-5 w-5" />
              Wellness Challenges
            </CardTitle>
            <p className="text-sm text-muted-foreground">
              Personal challenges to build healthy habits and achieve your wellness goals
            </p>
          </div>
          {activeTab === '30-day' && (
            <CustomChallengeForm onSubmit={createCustomChallenge} />
          )}
        </div>
      </CardHeader>
      <CardContent>
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="30-day" className="text-xs">30-Day</TabsTrigger>
            <TabsTrigger value="seasonal" className="text-xs">Seasonal</TabsTrigger>
            <TabsTrigger value="community" className="text-xs">Community</TabsTrigger>
            <TabsTrigger value="corporate" className="text-xs">Corporate</TabsTrigger>
          </TabsList>

          <TabsContent value={activeTab} className="mt-4">
            <div className="space-y-4 max-h-64 overflow-y-auto">
              {filteredChallenges.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  <p>No {activeTab} challenges available at the moment.</p>
                  {activeTab === '30-day' && (
                    <p className="text-xs mt-2">Create your own custom challenge to get started!</p>
                  )}
                </div>
              ) : (
                filteredChallenges.map((challenge) => (
                  <ChallengeCard
                    key={challenge.id}
                    challenge={challenge}
                    onJoin={joinChallenge}
                    onLeave={leaveChallenge}
                    onDelete={deleteChallenge}
                    onProgressUpdate={updateChallengeProgress}
                  />
                ))
              )}
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
};

export default WellnessChallenges;
