import { PasswordOptions, PasswordAnalysis, StrengthLabel } from '../types';

const CHAR_SETS = {
  lower: 'abcdefghijklmnopqrstuvwxyz',
  upper: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
  number: '0123456789',
  special: '!@#$%^&*()-_=+[]{};:,.<>/?`~|\\',
};

export const generatePassword = (options: PasswordOptions): string => {
  let pool = '';
  if (options.lower) pool += CHAR_SETS.lower;
  if (options.upper) pool += CHAR_SETS.upper;
  if (options.number) pool += CHAR_SETS.number;
  if (options.special) pool += CHAR_SETS.special;

  if (!pool) return '';

  let password = '';
  const crypto = window.crypto;
  const randomValues = new Uint32Array(options.length);
  crypto.getRandomValues(randomValues);

  for (let i = 0; i < options.length; i++) {
    password += pool[randomValues[i] % pool.length];
  }

  return password;
};

export const analyzePassword = (password: string): PasswordAnalysis => {
  const checks = {
    lower: /[a-z]/.test(password),
    upper: /[A-Z]/.test(password),
    number: /[0-9]/.test(password),
    special: /[^A-Za-z0-9]/.test(password),
    length: password.length >= 8,
  };

  let poolSize = 0;
  if (checks.lower) poolSize += 26;
  if (checks.upper) poolSize += 26;
  if (checks.number) poolSize += 10;
  if (checks.special) poolSize += 33;
  
  if (poolSize === 0) poolSize = 26; // Default fallback to avoid -Infinity

  const entropy = Math.log2(Math.pow(poolSize, password.length));

  let score = 0;
  if (entropy < 25) score = 0;
  else if (entropy < 45) score = 1;
  else if (entropy < 60) score = 2;
  else if (entropy < 80) score = 3;
  else score = 4;

  const suggestions: string[] = [];
  if (!checks.length) suggestions.push('Increase length to at least 8 characters');
  if (!checks.lower) suggestions.push('Add lowercase letters');
  if (!checks.upper) suggestions.push('Add uppercase letters');
  if (!checks.number) suggestions.push('Add numbers');
  if (!checks.special) suggestions.push('Add special characters');

  const labels = [
    StrengthLabel.VeryWeak,
    StrengthLabel.Weak,
    StrengthLabel.Fair,
    StrengthLabel.Strong,
    StrengthLabel.VeryStrong,
  ];

  return {
    entropy: Math.round(entropy),
    score,
    label: labels[score],
    checks,
    suggestions,
  };
};

export const getStrengthColor = (score: number): string => {
  switch (score) {
    case 0: return '#ef4444'; // Red-500
    case 1: return '#f97316'; // Orange-500
    case 2: return '#eab308'; // Yellow-500
    case 3: return '#84cc16'; // Lime-500
    case 4: return '#10b981'; // Emerald-500
    default: return '#cbd5e1';
  }
};
