
export interface PasswordStrengthResult {
  score: number; // 0-4 (weak to very strong)
  feedback: string[];
  isValid: boolean;
}

export const validatePasswordStrength = (password: string): PasswordStrengthResult => {
  const feedback: string[] = [];
  let score = 0;

  // Length check
  if (password.length >= 8) {
    score += 1;
  } else {
    feedback.push("Password must be at least 8 characters long");
  }

  // Character variety checks
  if (/[a-z]/.test(password)) {
    score += 1;
  } else {
    feedback.push("Include lowercase letters");
  }

  if (/[A-Z]/.test(password)) {
    score += 1;
  } else {
    feedback.push("Include uppercase letters");
  }

  if (/\d/.test(password)) {
    score += 1;
  } else {
    feedback.push("Include numbers");
  }

  if (/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)) {
    score += 1;
  } else {
    feedback.push("Include special characters (!@#$%^&* etc.)");
  }

  // Common password patterns to avoid
  const commonPasswords = [
    'password', '123456', 'qwerty', 'abc123', 'password123',
    'admin', 'letmein', 'welcome', '123456789', 'password1'
  ];

  if (commonPasswords.some(common => password.toLowerCase().includes(common))) {
    feedback.push("Avoid common passwords");
    score = Math.max(0, score - 1);
  }

  // Sequential characters check
  if (/123|abc|qwe/i.test(password)) {
    feedback.push("Avoid sequential characters");
    score = Math.max(0, score - 1);
  }

  return {
    score: Math.min(score, 4),
    feedback,
    isValid: score >= 3 && feedback.length === 0
  };
};

export const getPasswordStrengthLabel = (score: number): string => {
  switch (score) {
    case 0:
    case 1:
      return "Weak";
    case 2:
      return "Fair";
    case 3:
      return "Good";
    case 4:
      return "Strong";
    default:
      return "Weak";
  }
};

export const getPasswordStrengthColor = (score: number): string => {
  switch (score) {
    case 0:
    case 1:
      return "text-red-600";
    case 2:
      return "text-orange-600";
    case 3:
      return "text-yellow-600";
    case 4:
      return "text-green-600";
    default:
      return "text-red-600";
  }
};
