import React from 'react';
import { motion } from 'framer-motion';
import { FiGithub } from 'react-icons/fi';

export default function GithubSection() {
  return (
    <section className="py-32 relative border-t border-white/5 bg-[#030303] overflow-hidden">
      {/* 3D background gradient */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white opacity-[0.02] blur-[150px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 max-w-6xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div>
            <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-4 drop-shadow-lg">Open Source.</h2>
            <div className="h-[2px] w-16 bg-white/50" />
          </div>
          
          <a 
            href="https://github.com/Surudmahajan" 
            target="_blank" 
            rel="noopener noreferrer"
            className="group flex items-center gap-2 text-lg font-bold text-gray-300 hover:text-white transition-colors"
          >
            <FiGithub size={24} className="group-hover:scale-125 transition-transform duration-300" />
            @Surudmahajan
          </a>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 [perspective:1200px]">
          {/* Contribution Graph */}
          <motion.div
            initial={{ opacity: 0, rotateX: 10, y: 50 }}
            whileInView={{ opacity: 1, rotateX: 0, y: 0 }}
            whileHover={{ scale: 1.02, rotateX: 2, rotateY: -2, zIndex: 10 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, type: "spring", stiffness: 100 }}
            className="lg:col-span-2 bg-[#080808] rounded-3xl p-6 md:p-8 border border-white/10 hover:border-white/30 transition-all shadow-[0_10px_40px_rgba(0,0,0,0.8)] hover:shadow-[0_20px_60px_rgba(255,255,255,0.05)] overflow-x-auto transform-gpu"
          >
            <h3 className="text-sm font-bold text-white uppercase tracking-widest mb-6">Contribution Activity</h3>
            <img 
              src="https://github-readme-activity-graph.vercel.app/graph?username=Surudmahajan&bg_color=080808&color=ffffff&line=ffffff&point=ffffff&area=true&hide_border=true&custom_title=GitHub%20Commits" 
              alt="GitHub Activity Graph"
              className="w-full min-w-[600px] h-auto filter grayscale opacity-70 hover:opacity-100 hover:grayscale-0 transition-all duration-700"
            />
          </motion.div>

          {/* Streak Stats */}
          <motion.div
            initial={{ opacity: 0, rotateX: 10, y: 50 }}
            whileInView={{ opacity: 1, rotateX: 0, y: 0 }}
            whileHover={{ scale: 1.05, rotateX: -5, rotateY: 5, zIndex: 10 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2, type: "spring", stiffness: 100 }}
            className="lg:col-span-1 bg-[#080808] rounded-3xl p-6 md:p-8 border border-white/10 flex items-center justify-center hover:border-white/30 transition-all shadow-[0_10px_40px_rgba(0,0,0,0.8)] hover:shadow-[0_20px_60px_rgba(255,255,255,0.05)] transform-gpu"
          >
             <img 
              src="https://github-readme-streak-stats.herokuapp.com/?user=Surudmahajan&theme=transparent&hide_border=true&stroke=ffffff&ring=ffffff&fire=ffffff&currStreakNum=ffffff&sideNums=ffffff&currStreakLabel=a1a1aa&sideLabels=a1a1aa&dates=a1a1aa" 
              alt="GitHub Streak"
              className="w-full max-w-[400px] drop-shadow-[0_0_15px_rgba(255,255,255,0.1)]"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
