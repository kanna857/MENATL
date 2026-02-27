
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { TestTube, Pill, Dumbbell, Syringe, Zap } from 'lucide-react';

const simulationSchema = z.object({
  simulationType: z.string().min(1, 'Please select a simulation type.'),
  treatment: z.string().min(1, 'Please select a treatment option.'),
});

type SimulationFormValues = z.infer<typeof simulationSchema>;

const simulationOptions = {
  medications: ['Metformin', 'Lisinopril', 'Atorvastatin', 'Aspirin'],
  lifestyle_changes: ['Intermittent Fasting', 'Keto Diet', 'HIIT Workouts', '8-hours Sleep'],
  medical_procedures: ['Angioplasty', 'Gastric Bypass', 'ACL Reconstruction', 'Cataract Surgery'],
  supplements: ['Vitamin D', 'Omega-3', 'Creatine', 'Magnesium'],
};

interface SimulationControlsProps {
  onSimulate: (data: SimulationFormValues) => void;
  isSimulating?: boolean;
}

const SimulationControls = ({ onSimulate, isSimulating = false }: SimulationControlsProps) => {
  const [selectedType, setSelectedType] = useState<keyof typeof simulationOptions | ''>('');

  const form = useForm<SimulationFormValues>({
    resolver: zodResolver(simulationSchema),
    defaultValues: {
      simulationType: '',
      treatment: '',
    },
  });

  const handleTypeChange = (value: string) => {
    setSelectedType(value as keyof typeof simulationOptions);
    form.setValue('simulationType', value);
    form.resetField('treatment');
  };

  return (
    <Card className="bg-slate-800/50 border-slate-700 text-white">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <TestTube />
          Run Simulation
        </CardTitle>
        <CardDescription className="text-slate-400">Select a category and option to simulate its effect on your digital twin.</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSimulate)} className="space-y-6">
            <FormField
              control={form.control}
              name="simulationType"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Simulation Category</FormLabel>
                  <Select onValueChange={handleTypeChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger className="bg-slate-700 border-slate-600">
                        <SelectValue placeholder="Select a category" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent className="bg-slate-800 text-white border-slate-700">
                      <SelectItem value="medications"><Pill className="inline mr-2" /> Medications</SelectItem>
                      <SelectItem value="lifestyle_changes"><Dumbbell className="inline mr-2" /> Lifestyle Changes</SelectItem>
                      <SelectItem value="medical_procedures"><Syringe className="inline mr-2" /> Medical Procedures</SelectItem>
                      <SelectItem value="supplements"><TestTube className="inline mr-2" /> Supplements</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            {selectedType && (
              <FormField
                control={form.control}
                name="treatment"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Treatment Option</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger className="bg-slate-700 border-slate-600">
                          <SelectValue placeholder="Select an option" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent className="bg-slate-800 text-white border-slate-700">
                        {simulationOptions[selectedType].map((option) => (
                          <SelectItem key={option} value={option}>{option}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            )}

            <Button 
              type="submit" 
              className="w-full bg-purple-600 hover:bg-purple-700" 
              disabled={!selectedType || !form.watch('treatment') || isSimulating}
            >
              <Zap className="mr-2" /> 
              {isSimulating ? 'Running Simulation...' : 'Run Simulation'}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
};

export default SimulationControls;
