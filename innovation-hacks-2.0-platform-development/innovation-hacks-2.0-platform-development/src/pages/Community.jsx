import React from 'react';
import { motion } from 'framer-motion';
import { Users, ExternalLink } from 'lucide-react';
import { GlassCard } from '../components/ui/GlassCard';
import { GlowButton } from '../components/ui/GlowButton';
import { communityLinks } from '../data/siteData';

const Community = () => {
  return (
    <div className="container mx-auto px-6 py-20 min-h-screen">
      <div className="text-center mb-16">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-6xl font-black mb-6"
        >
          GLOBAL <span className="text-neon-purple">NETWORK</span>
        </motion.h1>
        <p className="text-gray-400 max-w-2xl mx-auto text-lg mb-8">
          Join 15,000+ builders, designers, and innovators. Share ideas, find teammates, and build the future together.
        </p>

        <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-white/5 border border-white/10 glass-panel">
          <Users className="text-neon-sky w-5 h-5" />
          <span className="font-bold">Total Network Size: <span className="text-neon-sky text-glow">15,000+</span></span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {communityLinks.map((link, idx) => (
          <motion.div 
            key={link.name}
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ delay: idx * 0.1 }}
          >
            <GlassCard 
              className="flex flex-col items-center text-center p-8 h-full"
              style={{ '--hover-glow': link.color }}
            >
              <div 
                className="w-20 h-20 rounded-full flex items-center justify-center mb-6 border-2"
                style={{ borderColor: `${link.color}50`, backgroundColor: `${link.color}10`, boxShadow: `0 0 20px ${link.color}30` }}
              >
                <span className="text-3xl font-black" style={{ color: link.color }}>{link.name.charAt(0)}</span>
              </div>
              
              <h3 className="text-2xl font-bold mb-2">{link.name}</h3>
              <p className="text-gray-400 text-sm mb-6 flex-grow">{link.description}</p>
              
              <div className="flex items-center gap-2 text-sm font-mono text-gray-500 mb-8 bg-black/30 px-4 py-1.5 rounded-full">
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: link.color, boxShadow: `0 0 10px ${link.color}` }}></span>
                {link.members} Members
              </div>

              <a href={link.url} target="_blank" rel="noopener noreferrer" className="w-full">
                <button 
                  className="w-full py-3 rounded-full font-bold uppercase text-sm tracking-wider transition-all duration-300 flex items-center justify-center gap-2"
                  style={{ 
                    backgroundColor: `${link.color}20`, 
                    color: link.color,
                    border: `1px solid ${link.color}50`,
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = link.color;
                    e.currentTarget.style.color = '#000';
                    e.currentTarget.style.boxShadow = `0 0 20px ${link.color}`;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = `${link.color}20`;
                    e.currentTarget.style.color = link.color;
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                >
                  Join Now <ExternalLink className="w-4 h-4" />
                </button>
              </a>
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Community;