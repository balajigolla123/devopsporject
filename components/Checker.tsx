import React, { useState, useEffect } from 'react';
import { Eye, EyeOff, ShieldCheck, AlertCircle, CheckCircle2 } from 'lucide-react';
import { analyzePassword, getStrengthColor } from '../utils/passwordUtils';
import { PasswordAnalysis } from '../types';
import { StrengthViz } from './StrengthViz';
import { motion, AnimatePresence } from 'framer-motion';

interface CheckerProps {
  externalPassword?: string;
}

export const Checker: React.FC<CheckerProps> = ({ externalPassword }) => {
  const [input, setInput] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [analysis, setAnalysis] = useState<PasswordAnalysis>(analyzePassword(''));

  useEffect(() => {
    if (externalPassword) {
      setInput(externalPassword);
    }
  }, [externalPassword]);

  useEffect(() => {
    setAnalysis(analyzePassword(input));
  }, [input]);

  return (
    <div className="h-full flex flex-col">
       <div className="mb-6 flex items-center justify-between">
        <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-emerald-600" />
          Strength Analysis
        </h2>
      </div>

      {/* Visualizer */}
      <div className="mb-8 bg-white/40 backdrop-blur-sm rounded-2xl p-4 border border-white/50 shadow-inner">
        <StrengthViz score={analysis.score} entropy={analysis.entropy} />
        
        <div className="text-center mt-2">
          <motion.div 
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-bold border shadow-sm backdrop-blur-md"
            initial={false}
            animate={{ 
              borderColor: `${getStrengthColor(analysis.score)}40`,
              backgroundColor: `${getStrengthColor(analysis.score)}15`,
              color: getStrengthColor(analysis.score)
            }}
          >
            {analysis.label}
          </motion.div>
        </div>
      </div>

      <div className="space-y-6">
        <div className="relative group">
            <div className="absolute inset-0 bg-emerald-500/5 rounded-xl blur-md group-hover:bg-emerald-500/10 transition-colors duration-300"></div>
            <input
              type={showPass ? "text" : "password"}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type a password to test..."
              className="relative w-full bg-white/50 backdrop-blur-sm border border-white/60 rounded-xl px-4 py-3.5 pr-12 text-slate-800 outline-none focus:bg-white/80 focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all placeholder:text-slate-400 shadow-sm"
            />
            <button
              onClick={() => setShowPass(!showPass)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-1.5 hover:bg-slate-200/50 rounded-lg transition-colors z-10"
            >
              {showPass ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
        </div>

        {/* Requirements Checklist */}
        <div className="space-y-3">
          <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wide opacity-80">Security Requirements</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
             <RequirementItem label="Min. 8 Characters" met={analysis.checks.length} />
             <RequirementItem label="Lowercase (a-z)" met={analysis.checks.lower} />
             <RequirementItem label="Uppercase (A-Z)" met={analysis.checks.upper} />
             <RequirementItem label="Numbers (0-9)" met={analysis.checks.number} />
             <RequirementItem label="Special Symbols" met={analysis.checks.special} />
          </div>
        </div>

        {/* Suggestions */}
        <AnimatePresence>
          {analysis.suggestions.length > 0 && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <div className="bg-orange-50/80 backdrop-blur-md border border-orange-100 rounded-xl p-4 shadow-sm">
                <h4 className="flex items-center gap-2 text-sm font-bold text-orange-800 mb-2">
                  <AlertCircle className="w-4 h-4" />
                  Suggestions
                </h4>
                <ul className="list-disc list-inside text-sm text-orange-700/90 space-y-1 font-medium">
                  {analysis.suggestions.map((s, i) => (
                    <li key={i}>{s}</li>
                  ))}
                </ul>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

const RequirementItem: React.FC<{ label: string; met: boolean }> = ({ label, met }) => (
  <div className={`
    flex items-center gap-2.5 p-2.5 rounded-lg transition-all duration-300 border
    ${met 
      ? 'bg-emerald-50/60 border-emerald-100 text-emerald-800 shadow-sm' 
      : 'bg-white/30 border-transparent text-slate-400'}
  `}>
    {met ? <CheckCircle2 className="w-4 h-4 text-emerald-500" /> : <div className="w-4 h-4 rounded-full border-2 border-slate-300/60" />}
    <span className={`text-sm font-medium ${met ? '' : 'decoration-slate-300'}`}>{label}</span>
  </div>
);