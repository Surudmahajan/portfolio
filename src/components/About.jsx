import React from 'react';
import { motion } from 'framer-motion';

export default function About() {
  return (
    <section id="about" className="py-32 relative border-t border-white/5">
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          
          {/* Section Title */}
          <div className="lg:col-span-4">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="text-3xl font-bold tracking-tight text-white mb-4"
            >
              About Me.
            </motion.h2>
            <motion.div 
              initial={{ opacity: 0, scaleX: 0 }}
              whileInView={{ opacity: 1, scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="h-[1px] w-12 bg-white/30 origin-left"
            />
          </div>

          {/* Narrative Content */}
          <div className="lg:col-span-8 space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="prose prose-invert max-w-none prose-p:text-gray-400 prose-p:leading-relaxed prose-p:font-light prose-strong:text-white prose-strong:font-medium"
            >
              <p className="text-lg">
                I am currently pursuing a <strong>B.Tech in Electronics and Computer Science</strong>. 
                My core passion lies in <strong>AI Engineering</strong> and backend architecture, where I love 
                solving practical, complex problems.
              </p>
              
              <p>
                My focus spans across Artificial Intelligence, Machine Learning, Backend Engineering, Automation, 
                and building developer-first tools. I deeply enjoy architecting and building scalable software that 
                bridges the gap between intelligent algorithms and real-world applications.
              </p>

              <div className="mt-12 p-8 rounded-2xl bg-[#0a0a0a] border border-white/5 relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-br from-white/[0.03] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <p className="text-sm text-gray-500 uppercase tracking-widest font-medium mb-3">Currently Building</p>
                <h3 className="text-2xl font-bold text-white mb-3">OmniEngineAI</h3>
                <p className="text-gray-400 font-light leading-relaxed">
                  A next-generation modular AI engineering platform bringing together multiple intelligent 
                  engineering engines into one unified ecosystem for students, developers, and professionals.
                </p>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
