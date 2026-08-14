import React, { useState, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlay, faTrophy, faSpinner } from '@fortawesome/free-solid-svg-icons';
import confetti from 'canvas-confetti';
import { motion, AnimatePresence } from 'framer-motion';
import type { Member } from '../types';

export const AdminPanel: React.FC = () => {
  const [members, setMembers] = useState<Member[]>([]);
  const [isSpinning, setIsSpinning] = useState(false);
  const [winner, setWinner] = useState<Member | null>(null);
  const [totalTickets, setTotalTickets] = useState(0);
  const [rouletteIndex, setRouletteIndex] = useState(0);

  const API_BASE = import.meta.env.VITE_API_URL || 'https://td-cbackend-rser.vercel.app';

  useEffect(() => {
    fetch(`${API_BASE}/api/ranking`)
      .then(res => res.json())
      .then(data => {
        setMembers(data);
        const tickets = data.reduce((acc: number, m: Member) => acc + (m.chances || 0), 0);
        setTotalTickets(tickets);
      })
      .catch(err => console.error('Failed to fetch members', err));
  }, []);

  const handleRunRaffle = async () => {
    if (members.length === 0) return;
    
    setIsSpinning(true);
    setWinner(null);
    
    try {
      const response = await fetch(`${API_BASE}/api/raffle`, { method: 'POST' });
      const data = await response.json();
      
      const realWinner = data.winner;
      
      // Roulette Animation Effect
      let currentIdx = 0;
      const spinDuration = 5000; // Increased to 5 seconds for more suspense
      const spinInterval = 120; // Slightly slower flash
      const totalSpins = spinDuration / spinInterval;

      const interval = setInterval(() => {
        setRouletteIndex((prev) => (prev + 1) % members.length);
        currentIdx++;

        // Easing out effect (slowing down at the end)
        if (currentIdx >= totalSpins) {
          clearInterval(interval);
          // End of spin
          setIsSpinning(false);
          setWinner(realWinner);

          if (realWinner) {
            // Fire confetti explosively
            const duration = 6000;
            const end = Date.now() + duration;

            const frame = () => {
              confetti({
                particleCount: 15,
                angle: 60,
                spread: 70,
                origin: { x: 0 },
                colors: ['#e892a7', '#d35e7b', '#b5415f', '#FFD700']
              });
              confetti({
                particleCount: 15,
                angle: 120,
                spread: 70,
                origin: { x: 1 },
                colors: ['#e892a7', '#d35e7b', '#b5415f', '#FFD700']
              });

              if (Date.now() < end) {
                requestAnimationFrame(frame);
              }
            };
            frame();
          }
        }
      }, spinInterval);

    } catch (error) {
      console.error('Error running raffle', error);
      setIsSpinning(false);
    }
  };

  return (
    <div className="relative space-y-8 pb-16 md:pb-0 min-h-screen">
      {/* Background Blobs */}
      <div className="absolute top-20 right-20 w-96 h-96 bg-brand-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob z-[-1]"></div>
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-rose-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000 z-[-1]"></div>

      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 glass-panel p-6">
        <div>
          <h1 className="text-3xl font-serif text-brand-700 drop-shadow-sm">Painel Administrativo</h1>
          <p className="text-sm text-gray-600 font-medium mt-1">Gerencie os participantes e realize o sorteio.</p>
        </div>
        <div className="bg-white/80 px-6 py-3 rounded-xl border border-white/50 shadow-sm flex items-center gap-3">
          <span className="text-sm text-gray-600 font-bold uppercase tracking-wide">Total na Urna:</span>
          <span className="text-2xl font-black text-brand-700">{totalTickets}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Participants List */}
        <div className="lg:col-span-2 glass-panel p-6 space-y-4">
          <h2 className="text-lg font-bold text-gray-800 border-b border-brand-200/50 pb-3 flex items-center gap-2">
            Participantes <span className="bg-brand-100 text-brand-600 px-2 py-0.5 rounded-full text-sm">{members.length}</span>
          </h2>
          <div className="overflow-x-auto max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
            <table className="w-full text-left text-sm relative">
              <thead className="text-xs text-gray-500 uppercase bg-white/50 sticky top-0 z-10 backdrop-blur-md">
                <tr>
                  <th className="px-4 py-3 rounded-l-lg font-bold">Membro</th>
                  <th className="px-4 py-3 font-bold">Instagram</th>
                  <th className="px-4 py-3 text-center rounded-r-lg font-bold">Chances</th>
                </tr>
              </thead>
              <tbody>
                {members.map((member) => (
                  <tr key={member.id} className="border-b border-white/40 hover:bg-white/60 transition-colors">
                    <td className="px-4 py-4 font-bold text-gray-800 flex items-center gap-3">
                      <img src={member.avatarUrl} alt={member.name} className="w-10 h-10 rounded-full border-2 border-white shadow-sm object-cover" />
                      {member.name}
                    </td>
                    <td className="px-4 py-4 text-brand-600/80 font-medium">{member.instagramHandle}</td>
                    <td className="px-4 py-4 text-center">
                      <span className="bg-brand-500 text-white py-1.5 px-3 rounded-lg font-bold shadow-sm">
                        {member.chances}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {members.length === 0 && (
              <p className="text-center text-gray-500 py-8 italic">Nenhum participante ainda.</p>
            )}
          </div>
        </div>

        {/* Raffle Action */}
        <div className="space-y-6">
          <div className="glass-panel p-8 text-center space-y-6 bg-gradient-to-br from-white/80 to-brand-50/80 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-200/40 rounded-bl-full -z-10 blur-xl"></div>
            <div>
              <h2 className="text-2xl font-serif font-bold text-brand-800">Realizar Sorteio</h2>
              <p className="text-xs text-gray-600 mt-2">O sistema rodará as fotos de todos na urna.</p>
            </div>
            
            <button 
              onClick={handleRunRaffle}
              disabled={isSpinning || totalTickets === 0}
              className="w-full bg-brand-600 hover:bg-brand-700 text-white font-black py-5 rounded-2xl shadow-xl shadow-brand-500/30 hover:shadow-brand-500/50 transition-all transform hover:-translate-y-1 active:translate-y-0 disabled:opacity-50 disabled:transform-none disabled:cursor-not-allowed flex items-center justify-center gap-3 text-xl border border-white/20"
            >
              {isSpinning ? (
                <>
                  <FontAwesomeIcon icon={faSpinner} className="animate-spin" />
                  Sorteando...
                </>
              ) : (
                <>
                  <FontAwesomeIcon icon={faPlay} />
                  RODAR ROLETA
                </>
              )}
            </button>
          </div>

          {/* Roulette / Winner Display */}
          <AnimatePresence mode="wait">
            {isSpinning && members.length > 0 && (
              <motion.div 
                key="spinning"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="glass-panel p-8 text-center border-4 border-brand-300 shadow-2xl relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-brand-400/10 animate-pulse"></div>
                <h3 className="text-sm font-black text-brand-600 uppercase tracking-widest mb-6 animate-bounce">
                  Sorteando...
                </h3>
                <div className="w-40 h-40 mx-auto rounded-full border-8 border-brand-100 shadow-[0_0_30px_rgba(211,94,123,0.5)] overflow-hidden relative">
                  <motion.img 
                    key={rouletteIndex}
                    src={members[rouletteIndex].avatarUrl}
                    initial={{ y: 80, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -80, opacity: 0 }}
                    transition={{ duration: 0.08 }}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h2 className="text-2xl font-black text-gray-800 mt-6 h-8 overflow-hidden drop-shadow-sm">
                  {members[rouletteIndex].name}
                </h2>
              </motion.div>
            )}

            {!isSpinning && winner && (
              <motion.div 
                key="winner"
                initial={{ opacity: 0, scale: 0.5, rotate: -5 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ type: "spring", bounce: 0.6, duration: 0.8 }}
                className="glass-panel p-8 text-center border-4 border-yellow-400 bg-gradient-to-br from-brand-50 to-white shadow-[0_0_50px_rgba(255,215,0,0.5)] relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-40 h-40 bg-yellow-200/40 rounded-bl-full -z-10 blur-xl"></div>
                <div className="absolute bottom-0 left-0 w-32 h-32 bg-brand-300/30 rounded-tr-full -z-10 blur-xl"></div>
                
                <motion.div 
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                  className="text-yellow-500 mb-4 drop-shadow-lg"
                >
                  <FontAwesomeIcon icon={faTrophy} className="text-6xl" />
                </motion.div>
                
                <h3 className="text-sm font-black text-brand-600 uppercase tracking-widest mb-6">
                  Grande Vencedora!
                </h3>
                
                <div className="relative w-40 h-40 mx-auto mb-6">
                  <div className="absolute inset-0 rounded-full border-4 border-yellow-400 animate-ping opacity-20"></div>
                  <img 
                    src={winner.avatarUrl} 
                    alt={winner.name}
                    className="w-40 h-40 rounded-full border-8 border-white shadow-2xl object-cover relative z-10" 
                  />
                </div>
                
                <h2 className="text-4xl font-serif font-black text-brand-800 mb-2 drop-shadow-sm">{winner.name}</h2>
                <p className="text-brand-600 font-bold text-lg mb-8">{winner.instagramHandle}</p>
                
                <div className="inline-block bg-gradient-to-r from-brand-500 to-brand-600 text-white px-8 py-3 rounded-full text-sm font-black shadow-lg shadow-brand-500/40">
                  Sorteada com {winner.chances} chance(s)
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
