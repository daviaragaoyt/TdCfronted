import React, { useState, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTrophy, faCamera, faHeart, faTicketAlt } from '@fortawesome/free-solid-svg-icons';
import { motion } from 'framer-motion';
import type { Member, Post } from '../types';

export const Dashboard: React.FC = () => {
  const [ranking, setRanking] = useState<Member[]>([]);
  const [posts, setPosts] = useState<Post[]>([]);

  const API_BASE = import.meta.env.VITE_API_URL || 'https://td-cbackend-rser.vercel.app';

  useEffect(() => {
    // Fetch ranking
    fetch(`${API_BASE}/api/ranking`)
      .then((res) => res.json())
      .then((data) => setRanking(data))
      .catch((err) => console.error('Failed to fetch ranking', err));

    // Fetch posts
    fetch(`${API_BASE}/api/posts`)
      .then((res) => res.json())
      .then((data) => setPosts(data))
      .catch((err) => console.error('Failed to fetch posts', err));
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 100 } }
  };

  return (
    <div className="relative pb-16 md:pb-0">
      {/* Background Blobs */}
      <div className="absolute top-0 left-10 w-72 h-72 bg-brand-300 rounded-full mix-blend-multiply filter blur-2xl opacity-30 animate-blob z-[-1]"></div>
      <div className="absolute top-0 right-10 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-2xl opacity-30 animate-blob animation-delay-2000 z-[-1]"></div>
      <div className="absolute -bottom-8 left-40 w-72 h-72 bg-rose-200 rounded-full mix-blend-multiply filter blur-2xl opacity-30 animate-blob animation-delay-4000 z-[-1]"></div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="space-y-12"
      >
        <motion.section variants={itemVariants} className="text-center space-y-4 glass-panel p-8">
          <h1 className="text-4xl md:text-6xl font-serif text-brand-700 mb-2 drop-shadow-sm">
            O TEMPO DE CANTAR chegou
          </h1>
          <h2 className="text-xl md:text-2xl font-sans text-brand-600 font-light tracking-wide">
            Sorteio Interativo do Congresso 2026
          </h2>
        </motion.section>

        {/* Posts Carousel */}
        {posts.length > 0 && (
          <motion.section variants={itemVariants} className="space-y-4">
            <div className="flex items-center gap-2 px-4">
              <FontAwesomeIcon icon={faCamera} className="text-brand-500 text-xl" />
              <h2 className="text-xl font-bold text-brand-800">Mural de Fotos</h2>
            </div>
            
            <div className="marquee-container py-4 overflow-hidden">
              <div className="marquee-content flex gap-6 px-4 animate-marquee">
                {/* Duplicate posts for seamless looping */}
                {[...posts, ...posts].map((post, index) => (
                  <div key={`${post.id}-${index}`} className="glass-card p-3 min-w-[220px] transform hover:scale-105 transition-transform duration-300 rotate-1 hover:rotate-0">
                    <div className="w-full h-48 bg-gray-100 rounded-lg overflow-hidden relative shadow-inner">
                      <img 
                        src={post.mediaUrl || post.member.avatarUrl} 
                        alt="Post" 
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = post.member.avatarUrl;
                        }}
                      />
                      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-3 pt-8">
                        <div className="text-sm font-bold text-white truncate drop-shadow-md">
                          {post.member.instagramHandle}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.section>
        )}

        <motion.section variants={itemVariants} className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="glass-card p-6 text-center space-y-3">
            <div className="w-14 h-14 bg-brand-100/80 text-brand-600 rounded-full flex items-center justify-center mx-auto text-2xl shadow-sm">
              <FontAwesomeIcon icon={faCamera} />
            </div>
            <h3 className="font-semibold text-brand-800">1. Tire Fotos</h3>
            <p className="text-sm text-gray-600">Registre momentos especiais do nosso evento.</p>
          </div>
          <div className="glass-card p-6 text-center space-y-3">
            <div className="w-14 h-14 bg-brand-100/80 text-brand-600 rounded-full flex items-center justify-center mx-auto text-2xl shadow-sm">
              <FontAwesomeIcon icon={faHeart} />
            </div>
            <h3 className="font-semibold text-brand-800">2. Marque a Igreja</h3>
            <p className="text-sm text-gray-600">Poste no Instagram marcando nosso @. O perfil precisa ser público!</p>
          </div>
          <div className="glass-card p-6 text-center space-y-3">
            <div className="w-14 h-14 bg-brand-100/80 text-brand-600 rounded-full flex items-center justify-center mx-auto text-2xl shadow-sm">
              <FontAwesomeIcon icon={faTicketAlt} />
            </div>
            <h3 className="font-semibold text-brand-800">3. Ganhe Chances</h3>
            <p className="text-sm text-gray-600">O sistema detecta sua postagem sozinho e te dá +1 chance!</p>
          </div>
        </motion.section>

        <motion.section variants={itemVariants} className="glass-panel p-6 md:p-8">
          <div className="flex items-center gap-2 mb-8 border-b border-brand-100/50 pb-4">
            <FontAwesomeIcon icon={faTrophy} className="text-brand-500 text-2xl" />
            <h2 className="text-2xl font-bold text-brand-800">Ranking de Chances</h2>
          </div>
          
          <div className="space-y-4">
            {ranking.map((member, index) => (
              <motion.div 
                whileHover={{ scale: 1.02, x: 5 }}
                key={member.id} 
                className="flex items-center justify-between p-4 rounded-xl border border-white/50 bg-white/40 hover:bg-white/60 transition-all shadow-sm hover:shadow-md"
              >
                <div className="flex items-center gap-4">
                  <div className="font-bold text-brand-500 w-8 text-center text-lg">
                    #{index + 1}
                  </div>
                  <img 
                    src={member.avatarUrl} 
                    alt={member.name} 
                    className="w-12 h-12 rounded-full border-2 border-white shadow-sm object-cover"
                  />
                  <div>
                    <p className="font-bold text-gray-800">{member.name}</p>
                    <p className="text-sm text-brand-600/80 font-medium">{member.instagramHandle}</p>
                  </div>
                </div>
                <div className="flex flex-col items-end">
                  <span className="font-black text-brand-700 text-2xl drop-shadow-sm">
                    {member.chances}
                  </span>
                  <span className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">
                    Chances
                  </span>
                </div>
              </motion.div>
            ))}
            {ranking.length === 0 && (
              <p className="text-center text-gray-500 py-8 italic">Nenhuma foto encontrada ainda. Seja a primeira a postar!</p>
            )}
          </div>
        </motion.section>
      </motion.div>
    </div>
  );
};
