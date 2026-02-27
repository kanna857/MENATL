
import React from 'react';
import { validatePasswordStrength, getPasswordStrengthLabel, getPasswordStrengthColor } from '@/utils/passwordValidation';
import { Progress } from '@/components/ui/progress';

interface PasswordStrengthIndicatorProps {
  password: string;
}

const PasswordStrengthIndicator = ({ password }: PasswordStrengthIndicatorProps) => {
  const strength = validatePasswordStrength(password);
  
  if (!password) return null;

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium">Password Strength</span>
        <span className={`text-sm font-medium ${getPasswordStrengthColor(strength.score)}`}>
          {getPasswordStrengthLabel(strength.score)}
        </span>
      </div>
      
      <Progress value={(strength.score / 4) * 100} className="h-2" />
      
      {strength.feedback.length > 0 && (
        <div className="space-y-1">
          {strength.feedback.map((item, index) => (
            <p key={index} className="text-xs text-muted-foreground flex items-center gap-1">
              <span className="text-red-500">•</span>
              {item}
            </p>
          ))}
        </div>
      )}
    </div>
  );
};

export default PasswordStrengthIndicator;
