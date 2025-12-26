import React from 'react';
import { RadialBarChart, RadialBar, PolarAngleAxis, ResponsiveContainer } from 'recharts';
import { getStrengthColor } from '../utils/passwordUtils';
import { motion } from 'framer-motion';

interface StrengthVizProps {
  score: number;
  entropy: number;
  maxEntropy?: number;
}

export const StrengthViz: React.FC<StrengthVizProps> = ({ score, entropy, maxEntropy = 120 }) => {
  // Normalize entropy for the chart (cap at 100% fill for visual consistency)
  const percentage = Math.min(100, Math.max(2, (entropy / maxEntropy) * 100));
  
  const data = [
    {
      name: 'Strength',
      value: percentage,
      fill: getStrengthColor(score),
    },
  ];

  return (
    <div className="relative w-full h-48 flex items-center justify-center">
      <ResponsiveContainer width="100%" height="100%">
        <RadialBarChart 
          cx="50%" 
          cy="50%" 
          innerRadius="65%" 
          outerRadius="85%" 
          barSize={15} 
          data={data} 
          startAngle={90} 
          endAngle={-270}
        >
          <PolarAngleAxis
            type="number"
            domain={[0, 100]}
            angleAxisId={0}
            tick={false}
          />
          <RadialBar
            background={{ fill: 'rgba(255, 255, 255, 0.4)' }}
            dataKey="value"
            cornerRadius={30} // Rounded caps
          />
        </RadialBarChart>
      </ResponsiveContainer>
      
      {/* Central Content */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        key={score} // Animate when score changes
        className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none"
      >
        <span className="text-3xl font-bold" style={{ color: getStrengthColor(score) }}>
          {entropy}
        </span>
        <span className="text-xs uppercase tracking-wider text-slate-500 font-semibold">Bits Entropy</span>
      </motion.div>
    </div>
  );
};