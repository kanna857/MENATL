
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Plus, Zap, Sparkles } from 'lucide-react';

interface AddTodoFormProps {
  onAddTodo: (text: string) => void;
}

const AddTodoForm: React.FC<AddTodoFormProps> = ({ onAddTodo }) => {
  const [newTodo, setNewTodo] = useState('');

  const handleSubmit = () => {
    if (newTodo.trim()) {
      onAddTodo(newTodo);
      setNewTodo('');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="relative">
          <Zap className="w-5 h-5 text-cyan-400" />
          <div className="absolute inset-0 bg-cyan-400/20 rounded-full blur-sm"></div>
        </div>
        <span className="text-lg font-semibold bg-gradient-to-r from-white to-cyan-200 bg-clip-text text-transparent">
          Neural Task Input
        </span>
        <div className="flex-1 h-px bg-gradient-to-r from-cyan-400/40 via-blue-400/20 to-transparent"></div>
      </div>
      
      <div className="flex gap-4">
        <div className="flex-1 relative group">
          <Input
            placeholder="Initialize new neural pathway or cognitive objective..."
            value={newTodo}
            onChange={(e) => setNewTodo(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSubmit()}
            className="bg-slate-900/60 border-slate-600/60 text-white placeholder:text-slate-400 focus:border-cyan-400/60 focus:ring-cyan-400/30 transition-all duration-300 pr-6 py-6 text-lg font-medium backdrop-blur-sm group-hover:bg-slate-900/80 group-hover:border-slate-500/60"
          />
          <div className="absolute inset-0 rounded-md bg-gradient-to-r from-blue-500/5 via-purple-500/5 to-cyan-500/5 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-600/20 to-cyan-600/20 rounded-md blur-sm opacity-0 group-focus-within:opacity-60 transition-opacity duration-300 -z-10"></div>
        </div>
        
        <Button 
          onClick={handleSubmit}
          disabled={!newTodo.trim()}
          className="bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-600 hover:from-blue-700 hover:via-purple-700 hover:to-cyan-700 text-white border-0 px-8 py-6 text-lg font-semibold transition-all duration-300 shadow-2xl hover:shadow-cyan-500/25 disabled:opacity-50 disabled:cursor-not-allowed relative group overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          <Plus className="w-5 h-5 mr-3" />
          <span className="relative z-10">Deploy Task</span>
          <Sparkles className="w-4 h-4 ml-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </Button>
      </div>
    </div>
  );
};

export default AddTodoForm;
