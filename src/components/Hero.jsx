import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex flex-col items-center justify-center pt-20 px-6">
      
      <div className="container mx-auto relative z-10 text-center max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-tight mb-4">
            Surud Mahajan
          </h1>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="text-xl md:text-2xl lg:text-3xl font-bold text-gray-300 mb-10 tracking-tight"
        >
          Building AI Systems That Solve Real Problems.
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="prose prose-invert max-w-3xl mx-auto prose-p:text-gray-400 prose-p:leading-relaxed prose-p:font-light prose-strong:text-white prose-strong:font-medium text-lg md:text-xl"
        >
          <p>
            I am currently pursuing a <strong>B.Tech in Electronics and Computer Science</strong>. 
            My core passion lies in <strong>AI Engineering</strong> and backend architecture, where I love 
            solving practical, complex problems.
          </p>
          <p>
            My focus spans across Artificial Intelligence, Machine Learning, Backend Engineering, Automation, 
            and building developer-first tools. I deeply enjoy architecting and building scalable software that 
            bridges the gap between intelligent algorithms and real-world applications.
          </p>

          <div className="mt-12 p-6 md:p-8 rounded-3xl bg-white/[0.02] border border-white/10 backdrop-blur-md shadow-[0_0_30px_rgba(255,255,255,0.03)] text-left group hover:border-white/20 transition-all duration-500">
            <p className="text-xs text-gray-500 uppercase tracking-widest font-bold mb-3">Currently Building</p>
            <h3 className="text-2xl font-bold text-white mb-2">OmniEngineAI</h3>
            <p className="text-gray-400 font-light text-base leading-relaxed mb-0">
              A next-generation modular AI engineering platform bringing together multiple intelligent 
              engineering engines into one unified ecosystem for students, developers, and professionals.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
