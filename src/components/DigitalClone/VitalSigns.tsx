
import React, { useState, useEffect } from 'react';
import { HeartPulse, Droplets, Wind, Thermometer, Edit3, Save, X } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

interface VitalSignProps {
  icon: React.ElementType;
  label: string;
  value: string;
  unit: string;
  color: string;
  isEditing: boolean;
  onEdit: () => void;
  onSave: (newValue: string) => void;
  onCancel: () => void;
}

const VitalSign = ({ icon: Icon, label, value, unit, color, isEditing, onEdit, onSave, onCancel }: VitalSignProps) => {
  const [editValue, setEditValue] = useState(value);

  useEffect(() => {
    setEditValue(value);
  }, [value]);

  const handleSave = () => {
    onSave(editValue);
  };

  return (
    <div className="flex items-center justify-between p-3 bg-slate-800 rounded-lg">
      <div className="flex items-center gap-3">
        <Icon className={`w-6 h-6 ${color}`} />
        <span className="font-medium">{label}</span>
      </div>
      <div className="flex items-center gap-2">
        {isEditing ? (
          <>
            <Input
              value={editValue}
              onChange={(e) => setEditValue(e.target.value)}
              className="w-20 h-8 text-sm bg-slate-700 border-slate-600"
            />
            <Button size="sm" variant="ghost" onClick={handleSave}>
              <Save className="w-4 h-4 text-green-400" />
            </Button>
            <Button size="sm" variant="ghost" onClick={onCancel}>
              <X className="w-4 h-4 text-red-400" />
            </Button>
          </>
        ) : (
          <>
            <div className="font-mono">
              <span className="text-lg font-bold">{value}</span>
              <span className="text-sm text-slate-400 ml-1">{unit}</span>
            </div>
            <Button size="sm" variant="ghost" onClick={onEdit}>
              <Edit3 className="w-4 h-4 text-slate-400" />
            </Button>
          </>
        )}
      </div>
    </div>
  );
};

interface VitalSignsProps {
  isSimulating?: boolean;
}

const VitalSigns = ({ isSimulating = false }: VitalSignsProps) => {
  const [vitals, setVitals] = useState({
    heartRate: 72,
    bloodPressure: '120/80',
    respiration: 16,
    temperature: 36.8,
  });

  const [editingField, setEditingField] = useState<string | null>(null);
  const [isAutoUpdate, setIsAutoUpdate] = useState(true);

  useEffect(() => {
    if (!isAutoUpdate) return;

    const updateInterval = isSimulating ? 1000 : 2000; // Faster updates during simulation
    const interval = setInterval(() => {
      if (isSimulating) {
        // More dramatic changes during simulation
        setVitals({
          heartRate: 80 + Math.floor(Math.random() * 40), // 80-120 bpm during simulation
          bloodPressure: `${125 + Math.floor(Math.random() * 20)}/${80 + Math.floor(Math.random() * 15)}`,
          respiration: 18 + Math.floor(Math.random() * 8), // 18-26 during simulation
          temperature: 36.8 + Math.random() * 0.8, // Slightly elevated during simulation
        });
      } else {
        // Normal resting vitals
        setVitals({
          heartRate: 70 + Math.floor(Math.random() * 10),
          bloodPressure: `${115 + Math.floor(Math.random() * 10)}/${75 + Math.floor(Math.random() * 10)}`,
          respiration: 15 + Math.floor(Math.random() * 4),
          temperature: 36.5 + Math.random(),
        });
      }
    }, updateInterval);

    return () => clearInterval(interval);
  }, [isAutoUpdate, isSimulating]);

  const handleEdit = (field: string) => {
    setIsAutoUpdate(false);
    setEditingField(field);
  };

  const handleSave = (field: string, newValue: string) => {
    const parsedValue = field === 'temperature' ? parseFloat(newValue) : 
                       field === 'heartRate' || field === 'respiration' ? parseInt(newValue) : 
                       newValue;

    setVitals(prev => ({ ...prev, [field]: parsedValue }));
    setEditingField(null);
  };

  const handleCancel = () => {
    setEditingField(null);
  };

  const toggleAutoUpdate = () => {
    setIsAutoUpdate(!isAutoUpdate);
    if (!isAutoUpdate) {
      setEditingField(null);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold mb-2 text-slate-300">
          Real-time Vital Signs
          {isSimulating && (
            <span className="ml-2 text-sm text-cyan-400 font-medium">SIMULATION MODE</span>
          )}
        </h3>
        <Button 
          size="sm" 
          variant="default" 
          onClick={toggleAutoUpdate}
          className="text-xs"
          disabled={isSimulating} // Disable manual control during simulation
        >
          {isAutoUpdate ? 'Manual Input' : 'Auto Update'}
        </Button>
      </div>
      
      <VitalSign 
        icon={HeartPulse} 
        label="Heart Rate" 
        value={String(vitals.heartRate)} 
        unit="bpm" 
        color={isSimulating ? "text-red-500" : "text-red-400"}
        isEditing={editingField === 'heartRate'}
        onEdit={() => handleEdit('heartRate')}
        onSave={(newValue) => handleSave('heartRate', newValue)}
        onCancel={handleCancel}
      />
      
      <VitalSign 
        icon={Droplets} 
        label="Blood Pressure" 
        value={vitals.bloodPressure} 
        unit="mmHg" 
        color={isSimulating ? "text-blue-500" : "text-blue-400"}
        isEditing={editingField === 'bloodPressure'}
        onEdit={() => handleEdit('bloodPressure')}
        onSave={(newValue) => handleSave('bloodPressure', newValue)}
        onCancel={handleCancel}
      />
      
      <VitalSign 
        icon={Wind} 
        label="Respiration" 
        value={String(vitals.respiration)} 
        unit="breaths/min" 
        color={isSimulating ? "text-teal-500" : "text-teal-400"}
        isEditing={editingField === 'respiration'}
        onEdit={() => handleEdit('respiration')}
        onSave={(newValue) => handleSave('respiration', newValue)}
        onCancel={handleCancel}
      />
      
      <VitalSign 
        icon={Thermometer} 
        label="Body Temp" 
        value={vitals.temperature.toFixed(1)} 
        unit="°C" 
        color={isSimulating ? "text-orange-500" : "text-orange-400"}
        isEditing={editingField === 'temperature'}
        onEdit={() => handleEdit('temperature')}
        onSave={(newValue) => handleSave('temperature', newValue)}
        onCancel={handleCancel}
      />
    </div>
  );
};

export default VitalSigns;
