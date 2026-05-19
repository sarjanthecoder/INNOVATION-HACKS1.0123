import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Medal } from 'lucide-react';
import { GlassCard } from '../components/ui/GlassCard';
import { leaderboard, winners } from '../data/winners';

const Winners = () => {
  return (
    <div className="container mx-auto px-6 py-20 min-h-screen">
      <div className="text-center mb-20">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-6xl font-black mb-6"
        >
          HALL OF <span className="text-neon-yellow text-glow">FAME</span>
        </motion.h1>
        <p className="text-gray-400 max-w-2xl mx-auto text-lg">
          Celebrating the brilliant minds who pushed the boundaries of innovation.
        </p>
      </div>

      {/* Global Leaderboard */}
      <section className="mb-24">
        <div className="flex items-center gap-3 mb-8">
          <Trophy className="text-neon-yellow w-8 h-8" />
          <h2 className="text-3xl font-bold">Season Leaderboard</h2>
        </div>
        
        <GlassCard className="p-0 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-black/40 border-b border-white/10">
                  <th className="p-5 font-bold text-gray-400">Rank</th>
                  <th className="p-5 font-bold text-gray-400">Hacker Name</th>
                  <th className="p-5 font-bold text-gray-400">Total Points</th>
                  <th className="p-5 font-bold text-gray-400">Hackathons Won</th>
                  <th className="p-5 font-bold text-gray-400">Participated</th>
                </tr>
              </thead>
              <tbody>
                {leaderboard.map((user, idx) => (
                  <motion.tr 
                    key={user.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    className="border-b border-white/5 hover:bg-white/5 transition-colors"
                  >
                    <td className="p-5">
                      <div className={`flex items-center justify-center w-10 h-10 rounded-full font-bold text-lg ${
                        user.rank === 1 ? 'bg-yellow-500/20 text-yellow-500 border border-yellow-500/50 shadow-[0_0_15px_rgba(234,179,8,0.3)]' : 
                        user.rank === 2 ? 'bg-gray-300/20 text-gray-300 border border-gray-300/50' : 
                        user.rank === 3 ? 'bg-amber-700/20 text-amber-500 border border-amber-700/50' : 
                        'bg-white/5 text-gray-400'
                      }`}>
                        #{user.rank}
                      </div>
                    </td>
                    <td className="p-5 font-bold text-white text-lg">{user.name}</td>
                    <td className="p-5 font-mono text-neon-sky text-xl font-bold text-glow">{user.points}</td>
                    <td className="p-5 text-gray-300">{user.wins}</td>
                    <td className="p-5 text-gray-500">{user.hackathons}</td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </GlassCard>
      </section>

      {/* Recent Winners */}
      <section>
        <h2 className="text-3xl font-bold mb-12">Recent Champions</h2>
        
        <div className="space-y-16">
          {winners.map((event, idx) => (
            <motion.div 
              key={event.hackathonTitle}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center gap-4 mb-6">
                <h3 className="text-2xl font-bold">{event.hackathonTitle}</h3>
                <span className="px-3 py-1 rounded-full bg-white/10 text-xs font-bold">{event.category}</span>
              </div>
              
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {event.winners.map((winner) => (
                  <GlassCard 
                    key={winner.team} 
                    className={`relative overflow-hidden ${winner.rank === 1 ? 'border-yellow-500/30' : ''}`}
                  >
                    {winner.rank === 1 && (
                      <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-500/10 blur-[50px] rounded-full pointer-events-none" />
                    )}
                    
                    <div className="flex justify-between items-start mb-6 relative z-10">
                      <div className={`px-4 py-1.5 rounded-full font-bold text-sm flex items-center gap-2 ${
                        winner.badge === 'gold' ? 'bg-yellow-500/20 text-yellow-500 border border-yellow-500/50' :
                        winner.badge === 'silver' ? 'bg-gray-300/20 text-gray-300 border border-gray-300/50' :
                        'bg-amber-700/20 text-amber-500 border border-amber-700/50'
                      }`}>
                        <Medal className="w-4 h-4" />
                        {winner.badge === 'gold' ? 'Winner' : winner.badge === 'silver' ? 'Runner Up' : '2nd Runner Up'}
                      </div>
                      <span className="font-mono text-neon-sky font-bold bg-neon-sky/10 px-3 py-1 rounded-lg border border-neon-sky/20">
                        {winner.prize}
                      </span>
                    </div>

                    <h4 className="text-xl font-bold text-white mb-1">{winner.team}</h4>
                    <div className="text-neon-cyan font-medium text-sm mb-4">{winner.project}</div>
                    <p className="text-gray-400 text-sm mb-6 bg-black/20 p-3 rounded-xl border border-white/5">
                      {winner.projectDesc}
                    </p>

                    <div>
                      <span className="text-xs text-gray-500 uppercase font-bold tracking-wider mb-2 block">Team Members</span>
                      <div className="flex flex-wrap gap-2">
                        {winner.members.map(member => (
                          <span key={member} className="text-xs px-2.5 py-1 rounded-full bg-white/5 text-gray-300">
                            {member}
                          </span>
                        ))}
                      </div>
                    </div>
                  </GlassCard>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Winners;