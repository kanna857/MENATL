import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Dumbbell, Sparkles, RotateCcw } from 'lucide-react';

const PersonalizedWorkoutPlanner = () => {
  const [fitnessLevel, setFitnessLevel] = useState('');
  const [workoutType, setWorkoutType] = useState('');
  const [timeAvailable, setTimeAvailable] = useState('');
  const [fitnessGoals, setFitnessGoals] = useState('');
  const [generatedPlan, setGeneratedPlan] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const generateWorkoutPlan = () => {
    console.log('Generating workout plan...');
    setIsGenerating(true);
    
    // Simulate API call delay
    setTimeout(() => {
      const plan = createWorkoutPlan(fitnessLevel, workoutType, timeAvailable, fitnessGoals);
      setGeneratedPlan(plan);
      setIsGenerating(false);
    }, 1500);
  };

  const createWorkoutPlan = (level: string, type: string, time: string, goals: string) => {
    const timeNum = parseInt(time) || 30;
    const planType = type || 'any';
    const userLevel = level || 'beginner';
    
    let plan = `🏋️ Your ${timeNum}-Minute ${userLevel.charAt(0).toUpperCase() + userLevel.slice(1)} Workout Plan\n\n`;
    
    if (planType === 'cardio' || planType === 'any') {
      plan += "🏃‍♀️ Warm-up (5 minutes):\n";
      plan += "• Light jogging in place\n";
      plan += "• Arm circles\n";
      plan += "• Dynamic stretches\n\n";
      
      plan += "💨 Cardio Section (15-20 minutes):\n";
      if (userLevel === 'beginner') {
        plan += "• Marching in place - 2 minutes\n";
        plan += "• Step touches - 3 minutes\n";
        plan += "• Modified jumping jacks - 2 minutes\n";
        plan += "• Walking lunges - 3 minutes\n";
      } else if (userLevel === 'intermediate') {
        plan += "• Jumping jacks - 3 minutes\n";
        plan += "• High knees - 2 minutes\n";
        plan += "• Burpees - 3 minutes\n";
        plan += "• Mountain climbers - 2 minutes\n";
      } else {
        plan += "• HIIT intervals - 5 minutes\n";
        plan += "• Sprint intervals - 4 minutes\n";
        plan += "• Plyometric exercises - 6 minutes\n";
      }
    }
    
    if (planType === 'strength' || planType === 'any') {
      plan += "\n💪 Strength Training (10-15 minutes):\n";
      if (userLevel === 'beginner') {
        plan += "• Wall push-ups - 2 sets of 8\n";
        plan += "• Bodyweight squats - 2 sets of 10\n";
        plan += "• Modified planks - 2 sets of 15 seconds\n";
      } else if (userLevel === 'intermediate') {
        plan += "• Push-ups - 3 sets of 12\n";
        plan += "• Squats - 3 sets of 15\n";
        plan += "• Planks - 3 sets of 30 seconds\n";
        plan += "• Lunges - 2 sets of 10 each leg\n";
      } else {
        plan += "• Diamond push-ups - 3 sets of 15\n";
        plan += "• Jump squats - 3 sets of 12\n";
        plan += "• Planks - 3 sets of 60 seconds\n";
        plan += "• Single-leg deadlifts - 3 sets of 8 each\n";
      }
    }
    
    plan += "\n🧘‍♀️ Cool-down (5 minutes):\n";
    plan += "• Static stretches\n";
    plan += "• Deep breathing\n";
    plan += "• Gentle yoga poses\n\n";
    
    if (goals) {
      plan += `🎯 Focus on your goals: ${goals}\n\n`;
    }
    
    plan += "💡 Remember: Stay hydrated and listen to your body!";
    
    return plan;
  };

  return (
    <Card className="h-full backdrop-blur-xl bg-white/5 border-white/10 shadow-2xl relative overflow-hidden">
      {/* Futuristic background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 via-transparent to-purple-500/5 rounded-lg"></div>
      
      <CardHeader className="relative z-10">
        <CardTitle className="flex items-center gap-3 text-2xl">
          <div className="p-2 rounded-lg bg-gradient-to-br from-indigo-500/20 to-purple-500/20 border border-indigo-400/20">
            <Dumbbell className="h-6 w-6 text-indigo-300" />
          </div>
          <span className="bg-gradient-to-r from-white to-indigo-100 bg-clip-text text-transparent">
            AI Workout Planner
          </span>
        </CardTitle>
        <p className="text-slate-300 leading-relaxed">
          Generate personalized workout routines tailored to your fitness level and goals
        </p>
      </CardHeader>

      <CardContent className="space-y-6 relative z-10">
        {!generatedPlan ? (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="fitness-level" className="text-slate-300 font-medium">Fitness Level</Label>
                <Select value={fitnessLevel} onValueChange={setFitnessLevel}>
                  <SelectTrigger className="bg-slate-900/50 border-slate-600/50 text-white focus:border-indigo-400/50">
                    <SelectValue placeholder="Select your level" />
                  </SelectTrigger>
                  <SelectContent className="bg-slate-900 border-slate-700">
                    <SelectItem value="beginner">Beginner</SelectItem>
                    <SelectItem value="intermediate">Intermediate</SelectItem>
                    <SelectItem value="advanced">Advanced</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="workout-type" className="text-slate-300 font-medium">Workout Type</Label>
                <Select value={workoutType} onValueChange={setWorkoutType}>
                  <SelectTrigger className="bg-slate-900/50 border-slate-600/50 text-white focus:border-indigo-400/50">
                    <SelectValue placeholder="Choose workout focus" />
                  </SelectTrigger>
                  <SelectContent className="bg-slate-900 border-slate-700">
                    <SelectItem value="any">Any</SelectItem>
                    <SelectItem value="cardio">Cardio</SelectItem>
                    <SelectItem value="strength">Strength Training</SelectItem>
                    <SelectItem value="yoga">Yoga</SelectItem>
                    <SelectItem value="hiit">HIIT</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="time-available" className="text-slate-300 font-medium">Time Available (minutes)</Label>
              <Input
                id="time-available"
                type="number"
                placeholder="30"
                value={timeAvailable}
                onChange={(e) => setTimeAvailable(e.target.value)}
                className="bg-slate-900/50 border-slate-600/50 text-white placeholder:text-slate-400 focus:border-indigo-400/50"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="fitness-goals" className="text-slate-300 font-medium">Fitness Goals (Optional)</Label>
              <Textarea
                id="fitness-goals"
                placeholder="e.g., lose weight, build muscle, improve endurance"
                value={fitnessGoals}
                onChange={(e) => setFitnessGoals(e.target.value)}
                className="h-20 bg-slate-900/50 border-slate-600/50 text-white placeholder:text-slate-400 focus:border-indigo-400/50 resize-none"
              />
            </div>

            <Button 
              onClick={generateWorkoutPlan} 
              className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white border-0 py-3 text-base font-medium transition-all duration-200 shadow-lg hover:shadow-xl" 
              disabled={isGenerating}
            >
              {isGenerating ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2"></div>
                  Generating Your Plan...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 mr-2" />
                  Generate Workout Plan
                </>
              )}
            </Button>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="bg-gradient-to-br from-slate-800/60 to-slate-900/60 p-6 rounded-xl border border-slate-600/30 backdrop-blur-sm">
              <pre className="whitespace-pre-wrap text-sm text-slate-200 leading-relaxed font-mono">{generatedPlan}</pre>
            </div>
            <Button 
              onClick={() => setGeneratedPlan(null)} 
              variant="outline" 
              className="w-full border-slate-600/50 text-slate-300 hover:bg-slate-800/50 hover:text-white transition-all duration-200"
            >
              <RotateCcw className="w-4 h-4 mr-2" />
              Create New Plan
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default PersonalizedWorkoutPlanner;
