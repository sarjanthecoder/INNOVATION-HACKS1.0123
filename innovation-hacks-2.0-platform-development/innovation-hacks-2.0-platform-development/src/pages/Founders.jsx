import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Twitter, Instagram } from 'lucide-react';
import { GlassCard } from '../components/ui/GlassCard';
import { founders } from '../data/founders';

const Founders = () => {
  const colorMap = {
    sky: 'var(--color-neon-sky)',
    purple: 'var(--color-neon-purple)',
    pink: 'var(--color-neon-pink)',
    blue: 'var(--color-neon-blue)',
  };

  return (
    <div className="container mx-auto px-6 py-20 min-h-screen">
      <div className="text-center mb-20">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-6xl font-black mb-6"
        >
          THE <span className="text-neon-cyan text-glow">ARCHITECTS</span>
        </motion.h1>
        <p className="text-gray-400 max-w-2xl mx-auto text-lg">
          Meet the visionary team behind Innovation Hacks 2.0.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
        {founders.map((founder, idx) => {
          const themeColor = colorMap[founder.color];
          
          return (
            <motion.div 
              key={founder.name}
              initial={{ opacity: 0, y: 20 }} 
              animate={{ opacity: 1, y: 0 }} 
              transition={{ delay: idx * 0.1 }}
            >
              <GlassCard 
                className="relative overflow-hidden group p-8"
                style={{ '--hover-border': themeColor }}
              >
                {/* Background Glow Effect */}
                <div 
                  className="absolute -top-32 -right-32 w-64 h-64 rounded-full blur-[100px] opacity-20 group-hover:opacity-40 transition-opacity duration-500 pointer-events-none"
                  style={{ backgroundColor: themeColor }}
                />

                <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 relative z-10">
                  <div 
                    className="w-24 h-24 shrink-0 rounded-full flex items-center justify-center text-3xl font-black border-2 shadow-lg"
                    style={{ 
                      borderColor: `${themeColor}50`, 
                      background: `linear-gradient(135deg, ${themeColor}20, transparent)`,
                      color: themeColor,
                      boxShadow: `0 0 20px ${themeColor}30`
                    }}
                  >
                    {founder.name.charAt(0)}
                  </div>
                  
                  <div className="text-center sm:text-left flex-grow">
                    <div className="inline-block px-3 py-1 rounded-full text-xs font-bold mb-3 border"
                         style={{ borderColor: `${themeColor}50`, backgroundColor: `${themeColor}10`, color: themeColor }}>
                      {founder.role}
                    </div>
                    <h2 className="text-3xl font-bold mb-2">{founder.name}</h2>
                    <p className="text-gray-400 text-sm mb-4 leading-relaxed font-italic">
                      {founder.bio}
                    </p>
                    
                    <div className="bg-black/30 p-4 rounded-2xl mb-4 border border-white/5">
                      <p className="text-gray-300 italic text-sm">{founder.quote}</p>
                    </div>

                    <div className="flex flex-wrap justify-center sm:justify-start gap-2 mb-6">
                      {founder.skills.map(skill => (
                        <span key={skill} className="text-xs px-2 py-1 rounded-full bg-white/5 text-gray-400 border border-white/10">
                          {skill}
                        </span>
                      ))}
                    </div>

                    <div className="flex justify-center sm:justify-start gap-3">
                      {[Github, Linkedin, Twitter, Instagram].map((Icon, i) => (
                        <a 
                          key={i} 
                          href="#" 
                          className="w-10 h-10 rounded-full flex items-center justify-center transition-all bg-white/5 border border-white/10"
                          style={{
                            ':hover': {
                              backgroundColor: `${themeColor}20`,
                              borderColor: themeColor,
                              color: themeColor,
                              boxShadow: `0 0 15px ${themeColor}50`
                            }
                          }}
                        >
                          <Icon className="w-4 h-4" />
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default Founders;