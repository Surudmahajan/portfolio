import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { FiGithub } from 'react-icons/fi';
import { cn, useIsMobile } from '../utils';
import { Canvas } from '@react-three/fiber';
import { Sphere, MeshDistortMaterial } from '@react-three/drei';

const projects = [
  {
    title: 'OmniEngineAI',
    status: 'Currently Building',
    description: 'A modular AI platform designed to unify multiple intelligent engineering engines into one ecosystem using scalable FastAPI services, intelligent workflows, and domain-specific AI assistants.',
    tech: ['FastAPI', 'AI Assistants', 'Python', 'React'],
    theme: '#4fa4ff', 
  },
  {
    title: 'Data Analysis Engine',
    status: 'In Development',
    description: 'An AI-assisted analytics platform capable of uploading datasets, performing statistical analysis, generating visualizations, forecasting trends, and producing intelligent insights.',
    tech: ['Python', 'Pandas', 'Machine Learning', 'Data Viz'],
    theme: '#10b981',
  },
  {
    title: 'OmniCore API',
    status: 'Live',
    description: 'OmniCore is an AI-powered developer data infrastructure platform that automatically acquires, normalizes, synchronizes, and exposes high-quality public datasets through intelligent APIs.',
    tech: ['API Design', 'Data Engineering', 'AI Discovery'],
    live: 'https://omnicoreapi.onrender.com/',
    github: 'https://github.com/Surudmahajan/omnicore',
    theme: '#f97316',
  },
  {
    title: 'Biomedical AI Chatbot',
    status: 'Live',
    description: 'A FastAPI-powered biomedical chatbot using Mistral LLM to answer biomedical service-related queries intelligently.',
    tech: ['FastAPI', 'Mistral LLM', 'Python'],
    live: 'https://biomedicalservice-bot.onrender.com/',
    github: 'https://github.com/Surudmahajan/biomedicalservice-bot',
    theme: '#06b6d4',
  },
  {
    title: 'CricPredic',
    status: 'Live',
    description: 'A machine learning-powered cricket prediction platform estimating live winning probabilities using match statistics.',
    tech: ['Machine Learning', 'Python', 'Stats'],
    live: 'https://cricpredic.onrender.com',
    github: 'https://github.com/Surudmahajan/cricpredic',
    theme: '#eab308',
  }
];

function CardBlob({ color }) {
  return (
    <div className="absolute -right-20 -bottom-20 w-[400px] h-[400px] opacity-0 group-hover:opacity-40 transition-opacity duration-700 pointer-events-none">
      <Canvas camera={{ position: [0, 0, 3] }}>
        <ambientLight intensity={1} />
        <directionalLight position={[1, 2, 3]} intensity={3} />
        <Sphere args={[1.2, 16, 16]}>
          <MeshDistortMaterial color={color} attach="material" distort={0.6} speed={3} roughness={0.2} metalness={0.8} wireframe />
        </Sphere>
      </Canvas>
    </div>
  );
}

export default function Projects() {
  const isMobile = useIsMobile();

  return (
    <section id="projects" className="py-32 relative bg-transparent overflow-hidden">
      <div className="container mx-auto px-6 max-w-7xl [perspective:2000px]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-24"
        >
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-4 drop-shadow-lg">Featured Projects.</h2>
          <div className="h-[2px] w-16 bg-white/50" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 lg:gap-12">
          {projects.map((project, idx) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, rotateX: 20, y: 100 }}
              whileInView={{ opacity: 1, rotateX: 0, y: 0 }}
              whileHover={{ 
                scale: 1.03, 
                rotateX: idx % 2 === 0 ? 3 : -3, 
                rotateY: idx % 2 === 0 ? -3 : 3,
                zIndex: 10
              }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, type: "spring", stiffness: 70 }}
              className="group relative bg-white/[0.02] backdrop-blur-sm rounded-3xl overflow-hidden border border-white/5 hover:border-white/20 transition-all shadow-2xl hover:shadow-[0_20px_60px_rgba(255,255,255,0.05)] transform-gpu flex flex-col p-10 min-h-[400px]"
            >
              
              {/* WebGL Distorted Sphere Background (Hover) - Only on Desktop */}
              {!isMobile && <CardBlob color={project.theme} />}

              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none overflow-hidden">
                <h1 className="absolute -right-10 top-10 text-[100px] font-black text-white/[0.03] rotate-[-10deg] tracking-tighter select-none whitespace-nowrap">
                  {project.title.split(' ')[0]}
                </h1>
              </div>

              <div className="relative z-10 flex flex-col flex-1">
                <div className="mb-8">
                  <span className={cn(
                    "px-4 py-1.5 text-[11px] uppercase tracking-widest font-bold rounded-full backdrop-blur-xl border shadow-lg inline-block",
                    project.status === 'Currently Building' ? 'bg-white/10 border-white/30 text-white' : 
                    project.status === 'In Development' ? 'bg-white/5 border-white/20 text-gray-300' :
                    'bg-green-500/10 border-green-500/30 text-green-400'
                  )}>
                    {project.status}
                  </span>
                </div>

                <h3 className="text-4xl font-extrabold text-white mb-6 tracking-tight drop-shadow-md transition-all duration-500">
                  {project.title}
                </h3>
                
                <p className="text-gray-400 text-lg leading-relaxed mb-10 font-light flex-1 relative z-10 group-hover:text-gray-200 transition-colors">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2.5 mb-12 relative z-10">
                  {project.tech.map((t) => (
                    <span key={t} className="text-xs font-bold text-gray-300 bg-white/5 px-3 py-1.5 rounded-lg border border-white/10 group-hover:border-white/30 group-hover:bg-white/10 transition-colors backdrop-blur-sm">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-6 pt-6 border-t border-white/10 mt-auto relative z-10">
                  {project.live && (
                    <a 
                      href={project.live} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm font-bold text-black hover:text-white transition-all bg-white hover:bg-transparent px-6 py-3 rounded-full border border-white hover:border-white shadow-[0_0_20px_rgba(255,255,255,0.2)] hover:shadow-none"
                    >
                      <ExternalLink size={18} /> Live Demo
                    </a>
                  )}
                  {project.github && (
                    <a 
                      href={project.github} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm font-bold text-gray-400 hover:text-white transition-colors"
                    >
                      <FiGithub size={18} /> Source Code
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
