import React, { useState, useEffect, useCallback } from 'react';
import { Copy, RefreshCw, Check, Settings2 } from 'lucide-react';
import { PasswordOptions } from '../types';
import { generatePassword } from '../utils/passwordUtils';
import { motion } from 'framer-motion';

interface GeneratorProps {
  onPasswordGenerated: (password: string) => void;
}

export const Generator: React.FC<GeneratorProps> = ({ onPasswordGenerated }) => {
  const [options, setOptions] = useState<PasswordOptions>({
    length: 16,
    lower: true,
    upper: true,
    number: true,
    special: true,
  });
  const [password, setPassword] = useState('');
  const [copied, setCopied] = useState(false);
  const [isRotating, setIsRotating] = useState(false);

  const handleGenerate = useCallback(() => {
    // Prevent unchecking all options
    if (!options.lower && !options.upper && !options.number && !options.special) {
      setOptions(prev => ({ ...prev, lower: true }));
      return;
    }

    const newPass = generatePassword(options);
    setPassword(newPass);
    onPasswordGenerated(newPass);
    setIsRotating(true);
    setTimeout(() => setIsRotating(false), 500);
  }, [options, onPasswordGenerated]);

  // Generate on mount
  useEffect(() => {
    handleGenerate();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const copyToClipboard = async () => {
    if (!password) return;
    try {
      await navigator.clipboard.writeText(password);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy', err);
    }
  };

  const updateOption = (key: keyof PasswordOptions, value: boolean | number) => {
    setOptions(prev => {
      const next = { ...prev, [key]: value };
      // Validation: At least one type must be selected
      if (!next.lower && !next.upper && !next.number && !next.special) {
        return prev;
      }
      return next;
    });
  };

  // Trigger regeneration when options change (debounced slightly for slider)
  useEffect(() => {
    const timer = setTimeout(() => {
      handleGenerate();
    }, 50);
    return () => clearTimeout(timer);
  }, [options, handleGenerate]);

  return (
    <div className="h-full flex flex-col">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
          <Settings2 className="w-5 h-5 text-blue-600" />
          Generator
        </h2>
      </div>

      <div className="relative group mb-8">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-300"></div>
        <div className="relative bg-white/50 backdrop-blur-md border border-white/60 rounded-xl p-4 shadow-sm flex items-center gap-3 transition-shadow hover:shadow-md hover:bg-white/60">
          <input
            type="text"
            readOnly
            value={password}
            className="flex-1 bg-transparent text-xl md:text-2xl font-mono text-slate-800 outline-none truncate placeholder-slate-400 tracking-wider"
            aria-label="Generated Password"
          />
          
          <div className="flex gap-2">
            <button
              onClick={handleGenerate}
              className="p-2.5 bg-white/50 hover:bg-white border border-white/50 text-slate-500 hover:text-blue-600 rounded-lg transition-all shadow-sm hover:shadow active:scale-95"
              aria-label="Regenerate"
            >
              <RefreshCw className={`w-5 h-5 ${isRotating ? 'animate-spin' : ''}`} />
            </button>
            <button
              onClick={copyToClipboard}
              className={`p-2.5 rounded-lg transition-all flex items-center gap-2 border shadow-sm hover:shadow active:scale-95 ${
                copied 
                  ? 'bg-emerald-100/80 border-emerald-200 text-emerald-700' 
                  : 'bg-blue-600 border-blue-500 text-white hover:bg-blue-500'
              }`}
              aria-label="Copy to clipboard"
            >
              {copied ? <Check className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
              <span className="text-sm font-medium hidden sm:inline">{copied ? 'Copied' : 'Copy'}</span>
            </button>
          </div>
        </div>
      </div>

      <div className="space-y-8 flex-1">
        {/* Length Slider */}
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <label htmlFor="length-slider" className="text-sm font-semibold text-slate-700">Password Length</label>
            <span className="px-3 py-1 rounded-lg bg-white/50 border border-white/60 text-lg font-bold text-blue-600 tabular-nums shadow-sm">
              {options.length}
            </span>
          </div>
          <input
            id="length-slider"
            type="range"
            min="8"
            max="64"
            value={options.length}
            onChange={(e) => updateOption('length', parseInt(e.target.value))}
            className="w-full h-2 bg-slate-200/50 rounded-lg appearance-none cursor-pointer accent-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
          />
          <div className="flex justify-between text-xs font-medium text-slate-400 px-1">
            <span>8</span>
            <span>64</span>
          </div>
        </div>

        {/* Options Toggles */}
        <div className="grid grid-cols-2 gap-4">
          <OptionToggle 
            label="Lowercase (a-z)" 
            checked={options.lower} 
            onChange={(c) => updateOption('lower', c)} 
          />
          <OptionToggle 
            label="Uppercase (A-Z)" 
            checked={options.upper} 
            onChange={(c) => updateOption('upper', c)} 
          />
          <OptionToggle 
            label="Numbers (0-9)" 
            checked={options.number} 
            onChange={(c) => updateOption('number', c)} 
          />
          <OptionToggle 
            label="Symbols (!@#)" 
            checked={options.special} 
            onChange={(c) => updateOption('special', c)} 
          />
        </div>
      </div>
    </div>
  );
};

interface OptionToggleProps {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}

const OptionToggle: React.FC<OptionToggleProps> = ({ label, checked, onChange }) => (
  <label className={`
    flex items-center gap-3 p-3.5 rounded-xl border cursor-pointer transition-all duration-200 shadow-sm
    ${checked 
      ? 'border-blue-200 bg-blue-50/50 shadow-blue-100' 
      : 'border-white/60 bg-white/40 hover:bg-white/60 hover:border-white/80'}
  `}>
    <div className={`
      w-5 h-5 rounded flex items-center justify-center border transition-all duration-200 shadow-sm
      ${checked ? 'bg-blue-600 border-blue-600 scale-110' : 'bg-white border-slate-300'}
    `}>
      {checked && <Check className="w-3.5 h-3.5 text-white" strokeWidth={3} />}
    </div>
    <input 
      type="checkbox" 
      className="hidden" 
      checked={checked} 
      onChange={(e) => onChange(e.target.checked)} 
    />
    <span className={`text-sm font-medium ${checked ? 'text-blue-900' : 'text-slate-600'}`}>
      {label}
    </span>
  </label>
);