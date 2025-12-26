export interface PasswordOptions {
  length: number;
  lower: boolean;
  upper: boolean;
  number: boolean;
  special: boolean;
}

export enum StrengthLabel {
  VeryWeak = 'Very Weak',
  Weak = 'Weak',
  Fair = 'Fair',
  Strong = 'Strong',
  VeryStrong = 'Very Strong',
}

export interface PasswordAnalysis {
  entropy: number;
  score: number; // 0-4
  label: StrengthLabel;
  checks: {
    lower: boolean;
    upper: boolean;
    number: boolean;
    special: boolean;
    length: boolean;
  };
  suggestions: string[];
}
