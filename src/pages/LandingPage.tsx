import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Brain, Zap, LineChart, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Navbar } from '../components/Navbar';
import { useLanguage } from '../contexts/LanguageContext';

export const LandingPage = () => {
  const { t } = useLanguage();

  const features = [
    {
      icon: Brain,
      title: t.landing.features.notes.title,
      desc: t.landing.features.notes.desc,
      color: "bg-blue-400"
    },
    {
      icon: Zap,
      title: t.landing.features.quiz.title,
      desc: t.landing.features.quiz.desc,
      color: "bg-yellow-400"
    },
    {
      icon: LineChart,
      title: t.landing.features.analytics.title,
      desc: t.landing.features.analytics.desc,
      color: "bg-green-400"
    }
  ];

  return (
    <div className="min-h-screen bg-[#f0f0f0] font-sans">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 px-4 border-b-4 border-black bg-white">
        <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block px-4 py-1 mb-6 bg-yellow-400 border-2 border-black font-black text-sm uppercase tracking-widest shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
          >
            {t.landing.hero.badge}
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-6xl md:text-8xl font-black tracking-tighter mb-8 leading-[0.9]"
          >
            {t.landing.hero.title1} <br />
            {t.landing.hero.title2} <br />
            <span className="text-blue-600">{t.landing.hero.title3}</span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="max-w-2xl text-xl font-bold mb-10 text-gray-600"
          >
            {t.landing.hero.desc}
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-6"
          >
            <Link to="/login" className="px-12 py-5 bg-yellow-400 text-black font-black text-2xl border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[-4px] hover:translate-y-[-4px] hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] transition-all flex items-center gap-3 uppercase tracking-tighter">
              {t.landing.hero.ctaStart} <ArrowRight className="w-8 h-8" />
            </Link>
            <button 
              onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-12 py-5 bg-white text-black font-black text-2xl border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,0.1)] hover:translate-x-[-4px] hover:translate-y-[-4px] hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,0.1)] transition-all uppercase tracking-tighter"
            >
              {t.landing.hero.ctaExplore}
            </button>
          </motion.div>
        </div>
        
        {/* Decorative elements */}
        <div className="absolute top-20 left-10 w-24 h-24 bg-red-400 border-4 border-black rounded-full -z-10 animate-bounce" />
        <div className="absolute bottom-20 right-10 w-32 h-32 bg-yellow-400 border-4 border-black rotate-12 -z-10" />
      </section>
      
      {/* Features Section */}
      <section id="features" className="py-24 px-4 max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-6xl font-black tracking-tighter mb-16 text-center uppercase">
          {t.landing.features.title}
        </h2>
        
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((f, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.02 }}
              className="bg-white p-8 border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] flex flex-col items-start"
            >
              <div className={`${f.color} p-4 border-2 border-black mb-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]`}>
                <f.icon className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-black mb-4 uppercase">{f.title}</h3>
              <p className="font-bold text-gray-600 leading-relaxed">
                {f.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </section>
      
      {/* Footer */}
      <footer className="bg-white border-t-4 border-black py-12 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="bg-yellow-400 p-2 border-2 border-black">
              <Brain className="w-6 h-6" />
            </div>
            <span className="font-black text-2xl tracking-tighter">SMARTLEARN AI</span>
          </div>
          
          <div className="flex gap-8 font-bold">
            <a href="#" className="hover:underline">About</a>
            <a href="#" className="hover:underline">Contact</a>
            <a href="#" className="hover:underline">Privacy</a>
          </div>
          
          <div className="text-gray-500 font-bold">
            © 2026 SmartLearn AI. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};
