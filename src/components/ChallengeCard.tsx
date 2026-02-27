
import React, { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { Calendar, Users, Building, Star, Target, Timer, Plus, Info, Trash2 } from 'lucide-react';
import { Challenge } from '@/types/wellness';

interface ChallengeCardProps {
  challenge: Challenge;
  onJoin: (id: string) => void;
  onLeave: (id: string) => void;
  onDelete: (id: string) => void;
  onProgressUpdate: (id: string, newProgress: number) => void;
}

const ChallengeCard = ({ challenge, onJoin, onLeave, onDelete, onProgressUpdate }: ChallengeCardProps) => {
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);

  const getTypeIcon = (type: string) => {
    switch (type) {
      case '30-day': return <Calendar className="h-4 w-4" />;
      case 'seasonal': return <Star className="h-4 w-4" />;
      case 'community': return <Users className="h-4 w-4" />;
      case 'corporate': return <Building className="h-4 w-4" />;
      default: return <Target className="h-4 w-4" />;
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy': return 'bg-green-500';
      case 'Medium': return 'bg-yellow-500';
      case 'Hard': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  const handleProgressIncrease = () => {
    const newProgress = Math.min(challenge.progress + 10, 100);
    onProgressUpdate(challenge.id, newProgress);
  };

  return (
    <>
      <Card className={`border-l-4 ${challenge.isCustom ? 'border-l-purple-500' : 'border-l-blue-500'}`}>
        <CardContent className="p-4">
          <div className="flex justify-between items-start mb-2">
            <div className="flex items-center gap-2">
              {getTypeIcon(challenge.type)}
              <h4 className="font-semibold text-sm">{challenge.title}</h4>
              {challenge.isCustom && (
                <Badge variant="secondary" className="text-xs">Custom</Badge>
              )}
            </div>
            <div className="flex items-center gap-2">
              <Badge className={`${getDifficultyColor(challenge.difficulty)} text-white text-xs`}>
                {challenge.difficulty}
              </Badge>
              {challenge.isJoined && (
                <Badge variant="secondary" className="text-xs">Joined</Badge>
              )}
            </div>
          </div>
          
          <p className="text-xs text-muted-foreground mb-3">
            {challenge.description}
          </p>

          <div className="flex items-center gap-1 mb-3 text-xs">
            <Timer className="h-3 w-3" />
            <span>{challenge.duration}</span>
          </div>

          {challenge.isJoined && (
            <div className="mb-3">
              <div className="flex justify-between items-center mb-1">
                <span className="text-xs text-muted-foreground">Progress</span>
                <span className="text-xs font-medium">{challenge.progress}%</span>
              </div>
              <Progress value={challenge.progress} className="h-2" />
            </div>
          )}

          <div className="mb-3">
            <p className="text-xs text-muted-foreground mb-1">Rewards:</p>
            <div className="flex flex-wrap gap-1">
              {challenge.rewards.map((reward, index) => (
                <Badge key={index} variant="outline" className="text-xs">
                  {reward}
                </Badge>
              ))}
            </div>
          </div>

          <div className="flex justify-between items-center">
            <div className="text-xs text-muted-foreground">
              {new Date(challenge.startDate).toLocaleDateString()} - {new Date(challenge.endDate).toLocaleDateString()}
            </div>
            <div className="flex gap-2">
              {challenge.isJoined && (
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => setIsDetailsOpen(true)}
                  className="text-xs flex items-center gap-1"
                >
                  <Info className="h-3 w-3" />
                  Details
                </Button>
              )}
              <Button
                size="sm"
                variant={challenge.isJoined ? "outline" : "default"}
                onClick={() => challenge.isJoined ? onLeave(challenge.id) : onJoin(challenge.id)}
                className="text-xs"
              >
                {challenge.isJoined ? 'Leave' : 'Join Challenge'}
              </Button>
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button
                    size="sm"
                    variant="outline"
                    className="text-xs flex items-center gap-1 text-red-600 hover:text-red-700"
                  >
                    <Trash2 className="h-3 w-3" />
                    Delete
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Delete Challenge</AlertDialogTitle>
                    <AlertDialogDescription>
                      Are you sure you want to delete "{challenge.title}"? This action cannot be undone.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction
                      onClick={() => onDelete(challenge.id)}
                      className="bg-red-600 hover:bg-red-700"
                    >
                      Delete
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Challenge Details Dialog */}
      <Dialog open={isDetailsOpen} onOpenChange={setIsDetailsOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              {getTypeIcon(challenge.type)}
              {challenge.title}
              {challenge.isCustom && (
                <Badge variant="secondary" className="text-xs">Custom</Badge>
              )}
            </DialogTitle>
            <DialogDescription>
              Track your progress and manage your challenge
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4">
            <div>
              <h4 className="font-medium mb-2">Description</h4>
              <p className="text-sm text-muted-foreground">{challenge.description}</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-1">Duration</h4>
                <p className="text-sm text-muted-foreground">{challenge.duration}</p>
              </div>
              <div>
                <h4 className="font-medium mb-1">Difficulty</h4>
                <Badge className={`${getDifficultyColor(challenge.difficulty)} text-white text-xs`}>
                  {challenge.difficulty}
                </Badge>
              </div>
            </div>

            <div>
              <h4 className="font-medium mb-2">Progress</h4>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm text-muted-foreground">Current Progress</span>
                <span className="text-sm font-medium">{challenge.progress}%</span>
              </div>
              <Progress value={challenge.progress} className="h-3 mb-3" />
              <Button
                onClick={handleProgressIncrease}
                disabled={challenge.progress >= 100}
                className="w-full flex items-center gap-2"
                size="sm"
              >
                <Plus className="h-4 w-4" />
                {challenge.progress >= 100 ? 'Challenge Completed!' : 'Update Progress (+10%)'}
              </Button>
            </div>

            <div>
              <h4 className="font-medium mb-2">Rewards</h4>
              <div className="flex flex-wrap gap-2">
                {challenge.rewards.map((reward, index) => (
                  <Badge key={index} variant="outline" className="text-sm">
                    {reward}
                  </Badge>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-medium mb-1">Challenge Period</h4>
              <p className="text-sm text-muted-foreground">
                {new Date(challenge.startDate).toLocaleDateString()} - {new Date(challenge.endDate).toLocaleDateString()}
              </p>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDetailsOpen(false)}>
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default ChallengeCard;
