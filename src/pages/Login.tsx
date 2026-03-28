import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { Brain, Mail, Lock, Phone, ArrowRight, BookOpen as BookIcon } from 'lucide-react';

export const Login = () => {
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [isOpening, setIsOpening] = useState(false);
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsOpening(true);
    
    // Extract name from email (part before @)
    const extractedName = email.split('@')[0];
    localStorage.setItem('smartlearn_user_name', extractedName);
    
    // Clear progress data for new session/account entry
    localStorage.removeItem('smartlearn_progress');

    // Navigate after animation completes
    setTimeout(() => {
      navigate('/dashboard');
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-[#d1d5db] flex items-center justify-center p-4 overflow-hidden font-sans">
      <div className="relative max-w-5xl w-full h-[700px] flex shadow-[30px_30px_0px_0px_rgba(0,0,0,1)] border-4 border-black bg-white overflow-hidden">
        
        {/* Left Side: Book Spine & Cover */}
        <div className="w-16 bg-black flex flex-col items-center py-8 gap-4 border-r-4 border-black shrink-0">
          {[...Array(10)].map((_, i) => (
            <div key={i} className="w-8 h-1 bg-white/20 rounded-full" />
          ))}
        </div>

        {/* Left Page (Static) */}
        <div className="flex-1 bg-yellow-400 p-12 flex flex-col items-center justify-center text-center border-r-2 border-black/20">
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white p-6 border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] mb-8"
          >
            <Brain className="w-20 h-20" />
          </motion.div>
          <h1 className="text-5xl font-black tracking-tighter uppercase mb-4">SmartLearn AI</h1>
          <div className="h-2 w-32 bg-black mb-8" />
          <p className="font-black text-xl uppercase tracking-widest text-black/60 italic font-handwriting">
            "Education is the most powerful weapon which you can use to change the world."
          </p>
          <div className="mt-12 flex flex-col items-center gap-2">
            <span className="font-black text-sm uppercase tracking-widest">AI Teacher</span>
            <span className="text-3xl font-handwriting font-bold">Lavanya</span>
          </div>
        </div>

        {/* Right Page (The one that turns) */}
        <div className="flex-1 bg-[#fffdf5] relative overflow-hidden">
          {/* The Actual Form Content */}
          <div className="p-12 h-full flex flex-col">
            <div className="flex justify-between items-center mb-10 border-b-4 border-black pb-4">
              <h2 className="text-3xl font-black uppercase">Student Entry</h2>
              <BookIcon className="w-8 h-8 opacity-20" />
            </div>

            <form onSubmit={handleLogin} className="space-y-6 flex-1">
              <div className="space-y-2">
                <label className="block font-black uppercase text-xs tracking-widest">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full pl-12 pr-4 py-4 border-4 border-black font-handwriting text-3xl focus:outline-none focus:bg-yellow-50 transition-colors placeholder:font-sans placeholder:text-sm"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="block font-black uppercase text-xs tracking-widest">Phone Number</label>
                <div className="relative">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+1 (555) 000-0000"
                    className="w-full pl-12 pr-4 py-4 border-4 border-black font-handwriting text-3xl focus:outline-none focus:bg-yellow-50 transition-colors placeholder:font-sans placeholder:text-sm"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="block font-black uppercase text-xs tracking-widest">Password</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-12 pr-4 py-4 border-4 border-black font-handwriting text-3xl focus:outline-none focus:bg-yellow-50 transition-colors placeholder:font-sans placeholder:text-sm"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-5 bg-black text-white font-black text-2xl border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,0.2)] hover:translate-x-[-4px] hover:translate-y-[-4px] hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,0.2)] active:translate-x-0 active:translate-y-0 active:shadow-[4px_4px_0px_0px_rgba(0,0,0,0.2)] transition-all flex items-center justify-center gap-3 mt-8"
              >
                ENTER DASHBOARD <ArrowRight className="w-8 h-8" />
              </button>
            </form>
          </div>

          {/* Page Turn Overlay */}
          <AnimatePresence>
            {isOpening && (
              <motion.div
                initial={{ clipPath: 'polygon(100% 0, 100% 0, 100% 0, 100% 0)' }}
                animate={{ 
                  clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)',
                }}
                transition={{ duration: 1.5, ease: "easeInOut" }}
                className="absolute inset-0 bg-yellow-400 z-50 flex items-center justify-center border-l-8 border-black shadow-[-20px_0px_40px_rgba(0,0,0,0.3)]"
                style={{ transformOrigin: 'left center' }}
              >
                <div className="text-center">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  >
                    <Brain className="w-24 h-24 text-black" />
                  </motion.div>
                  <h2 className="text-4xl font-black mt-6 uppercase tracking-tighter">Opening Knowledge...</h2>
                </div>
                
                {/* Diagonal Peel Effect Shadow */}
                <motion.div 
                   initial={{ x: '100%', y: '-100%' }}
                   animate={{ x: '-100%', y: '100%' }}
                   transition={{ duration: 1.5, ease: "easeInOut" }}
                   className="absolute inset-0 bg-gradient-to-tr from-black/20 via-transparent to-transparent pointer-events-none"
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Background Decorations */}
      <div className="fixed top-0 left-0 w-full h-full -z-10 opacity-10 pointer-events-none">
        <div className="absolute top-10 left-10 w-64 h-64 bg-blue-400 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-red-400 rounded-full blur-3xl" />
      </div>
    </div>
  );
};
