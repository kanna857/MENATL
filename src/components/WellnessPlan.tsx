
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Target, Zap, Sparkles, ArrowRight } from 'lucide-react';

const WellnessPlan = () => {
  const [nutritionGoal, setNutritionGoal] = useState('');
  const [exerciseGoal, setExerciseGoal] = useState('');
  const { toast } = useToast();

  const addToTodoList = () => {
    if (nutritionGoal || exerciseGoal) {
      console.log('Adding to To-Do list:', { nutritionGoal, exerciseGoal });

      const goalsToAdd = [];

      // Collect goals to add
      if (nutritionGoal.trim()) {
        console.log('Adding nutrition goal');
        goalsToAdd.push({ text: `Nutrition: ${nutritionGoal}`, category: 'wellness' });
      }

      if (exerciseGoal.trim()) {
        console.log('Adding exercise goal');
        goalsToAdd.push({ text: `Exercise: ${exerciseGoal}`, category: 'wellness' });
      }

      // Store in localStorage for cross-page persistence
      const existingPendingGoals = localStorage.getItem('pendingGoals');
      const pendingGoals = existingPendingGoals ? JSON.parse(existingPendingGoals) : [];
      const updatedPendingGoals = [...pendingGoals, ...goalsToAdd];
      localStorage.setItem('pendingGoals', JSON.stringify(updatedPendingGoals));

      // Also dispatch events for same-page listening
      goalsToAdd.forEach(goal => {
        const event = new CustomEvent('goalAdded', {
          detail: { goal: goal.text, category: goal.category }
        });
        window.dispatchEvent(event);
      });

      toast({
        title: "Goals Deployed",
        description: "Your wellness objectives have been integrated into the system!"
      });

      // Clear the form
      setNutritionGoal('');
      setExerciseGoal('');
    } else {
      toast({
        title: "Neural Input Required",
        description: "Please configure at least one wellness objective before deployment.",
        variant: "destructive"
      });
    }
  };

  return (
    <Card className="h-full backdrop-blur-2xl bg-white/[0.02] border-white/10 shadow-2xl relative overflow-hidden group hover:shadow-orange-500/20 transition-all duration-500">
      {/* Advanced glow effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 via-amber-500/5 to-yellow-500/10 rounded-xl opacity-0 group-hover:opacity-100 transition-all duration-700"></div>
      <div className="absolute -inset-1 bg-gradient-to-r from-orange-600/20 via-amber-600/20 to-yellow-600/20 rounded-xl blur-sm opacity-0 group-hover:opacity-60 transition-all duration-500 -z-10"></div>

      {/* Animated border */}
      <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-orange-500/30 via-amber-500/30 to-yellow-500/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

      <CardHeader className="relative z-10 pb-6">
        <CardTitle className="flex items-center gap-3 text-xl font-bold">
          <div className="relative p-2 rounded-lg bg-gradient-to-br from-orange-500/20 to-amber-500/20 border border-orange-400/30 backdrop-blur-sm">
            <Target className="h-5 w-5 text-orange-300" />
            <div className="absolute inset-0 bg-gradient-to-br from-orange-400/20 to-amber-400/20 rounded-lg animate-pulse"></div>
          </div>
          <div className="flex flex-col">
            <span className="bg-gradient-to-r from-white via-orange-100 to-amber-200 bg-clip-text text-transparent">
              Wellness Architect
            </span>
            <div className="flex items-center gap-2 mt-1">
              <Zap className="w-3 h-3 text-orange-400" />
              <span className="text-xs text-orange-300 font-medium">Goal Synthesis Engine</span>
            </div>
          </div>
        </CardTitle>
        <p className="text-slate-300 text-sm font-light leading-relaxed mt-2">
          Configure personalized wellness objectives with intelligent tracking optimization
        </p>
      </CardHeader>

      <CardContent className="space-y-6 relative z-10">
        <div className="space-y-4">
          <div className="relative group/input">
            <Label htmlFor="nutrition-goals" className="text-sm font-medium text-slate-300 mb-2 block">
              Nutrition Protocol
            </Label>
            <Input
              id="nutrition-goals"
              placeholder="e.g., Optimize micronutrient density with 8 servings daily"
              value={nutritionGoal}
              onChange={(e) => setNutritionGoal(e.target.value)}
              className="bg-slate-900/60 border-slate-600/60 text-white placeholder:text-slate-400 focus:border-orange-400/60 focus:ring-orange-400/30 transition-all duration-300 font-medium backdrop-blur-sm group-hover/input:bg-slate-900/80 group-hover/input:border-slate-500/60"
            />
            <div className="absolute inset-0 rounded-md bg-gradient-to-r from-orange-500/5 via-amber-500/5 to-yellow-500/5 pointer-events-none opacity-0 group-hover/input:opacity-100 transition-opacity duration-300"></div>
          </div>

          <div className="relative group/input">
            <Label htmlFor="exercise-goals" className="text-sm font-medium text-slate-300 mb-2 block">
              Movement Framework
            </Label>
            <Input
              id="exercise-goals"
              placeholder="e.g., Execute 12,000 steps with biometric optimization"
              value={exerciseGoal}
              onChange={(e) => setExerciseGoal(e.target.value)}
              className="bg-slate-900/60 border-slate-600/60 text-white placeholder:text-slate-400 focus:border-orange-400/60 focus:ring-orange-400/30 transition-all duration-300 font-medium backdrop-blur-sm group-hover/input:bg-slate-900/80 group-hover/input:border-slate-500/60"
            />
            <div className="absolute inset-0 rounded-md bg-gradient-to-r from-orange-500/5 via-amber-500/5 to-yellow-500/5 pointer-events-none opacity-0 group-hover/input:opacity-100 transition-opacity duration-300"></div>
          </div>
        </div>

        <Button
          onClick={addToTodoList}
          className="w-full bg-gradient-to-r from-orange-600 via-amber-600 to-yellow-600 hover:from-orange-700 hover:via-amber-700 hover:to-yellow-700 text-white border-0 py-3 text-base font-semibold transition-all duration-300 shadow-2xl hover:shadow-orange-500/25 relative group/btn overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300"></div>
          <Sparkles className="w-4 h-4 mr-2" />
          <span className="relative z-10">Deploy to System</span>
          <ArrowRight className="w-4 h-4 ml-2 opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300" />
        </Button>
      </CardContent>
    </Card>
  );
};

export default WellnessPlan;
