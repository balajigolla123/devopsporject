import React, { useState } from 'react';
import { Generator } from './components/Generator';
import { Checker } from './components/Checker';
import { Shield, LockKeyhole } from 'lucide-react';
import { motion } from 'framer-motion';

export default function App() {
  // Shared state: generated password can be fed into checker for immediate feedback
  const [generatedPass, setGeneratedPass] = useState('');

  return (
    <div className="min-h-screen w-full relative bg-slate-50 flex flex-col items-center overflow-hidden">
      
      {/* Animated Background Blobs */}
      <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-cyan-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-32 left-1/3 w-96 h-96 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>
        <div className="absolute bottom-1/4 right-10 w-80 h-80 bg-indigo-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
      </div>
      
      {/* Noise Overlay */}
      <div className="absolute inset-0 w-full h-full bg-noise pointer-events-none z-0"></div>

      <div className="relative z-10 w-full flex flex-col items-center py-8 px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div 
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl w-full text-center mb-10"
        >
          <div className="inline-flex items-center justify-center p-3.5 bg-white/70 backdrop-blur-md rounded-2xl shadow-xl shadow-blue-900/5 mb-5 ring-1 ring-white/60">
            <LockKeyhole className="w-8 h-8 text-blue-600" />
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-slate-800 tracking-tight mb-4 drop-shadow-sm">
            Pass<span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">Hard</span>
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto font-medium leading-relaxed">
            Unbreakable security starts here. Generate military-grade passwords and analyze their entropy instantly.
          </p>
        </motion.div>

        {/* Main Content Grid */}
        <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          
          {/* Generator Card */}
          <motion.div 
            initial={{ x: -30, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="glass-panel rounded-3xl p-6 md:p-8 hover:shadow-[0_8px_30px_rgb(0,0,0,0.04)] transition-shadow duration-500"
          >
            <Generator onPasswordGenerated={setGeneratedPass} />
          </motion.div>

          {/* Checker Card */}
          <motion.div 
             initial={{ x: 30, opacity: 0 }}
             animate={{ x: 0, opacity: 1 }}
             transition={{ delay: 0.4, duration: 0.5 }}
             className="glass-panel rounded-3xl p-6 md:p-8 hover:shadow-[0_8px_30px_rgb(0,0,0,0.04)] transition-shadow duration-500"
          >
            <Checker externalPassword={generatedPass} />
          </motion.div>
        </div>

        <motion.footer 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-16 text-center text-slate-500 text-sm font-medium"
        >
          <p>© {new Date().getFullYear()} PassHard. Secure client-side generation.</p>
        </motion.footer>
      </div>
    </div>
  );
}