import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import { useIsMobile } from '../utils';

const skillsData = [
  {
    category: "AI",
    skills: ["Python", "Machine Learning", "LLM Integration", "Prompt Engineering"],
    color: "#4fa4ff",
    geometry: <octahedronGeometry args={[1, 0]} />
  },
  {
    category: "Backend",
    skills: ["FastAPI", "Flask", "REST APIs", "Authentication", "SQLite", "SQL"],
    color: "#10b981",
    geometry: <icosahedronGeometry args={[1, 0]} />
  },
  {
    category: "Frontend",
    skills: ["React", "JavaScript", "HTML", "CSS", "Responsive Design", "Wix Studio"],
    color: "#f97316",
    geometry: <dodecahedronGeometry args={[1, 0]} />
  },
  {
    category: "Developer Tools",
    skills: ["Git", "GitHub", "Docker", "VS Code", "PyCharm"],
    color: "#06b6d4",
    geometry: <tetrahedronGeometry args={[1, 0]} />
  },
  {
    category: "Deployment",
    skills: ["Hugging Face Spaces", "Netlify", "Vercel", "Cloudflare"],
    color: "#eab308",
    geometry: <torusGeometry args={[0.7, 0.3, 16, 32]} />
  }
];

function RotatingShape({ color, geometry }) {
  const mesh = useRef();
  useFrame((state) => {
    if (mesh.current) {
      mesh.current.rotation.x = state.clock.getElapsedTime() * 0.5;
      mesh.current.rotation.y = state.clock.getElapsedTime() * 0.3;
    }
  });

  return (
    <Float speed={2} rotationIntensity={2} floatIntensity={2}>
      <mesh ref={mesh}>
        {geometry}
        <meshStandardMaterial color={color} wireframe />
      </mesh>
    </Float>
  );
}

function SkillGeometry({ color, geometry }) {
  return (
    <div className="absolute right-4 top-4 w-24 h-24 opacity-20 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
      <Canvas camera={{ position: [0, 0, 3] }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[1, 2, 3]} intensity={2} />
        <RotatingShape color={color} geometry={geometry} />
      </Canvas>
    </div>
  );
}

export default function Skills() {
  const isMobile = useIsMobile();

  return (
    <section id="skills" className="py-32 relative bg-transparent overflow-hidden">
      <div className="container mx-auto px-6 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-20 text-center flex flex-col items-center"
        >
          <h2 className="text-3xl font-bold tracking-tight text-white mb-4 drop-shadow-lg">Technical Arsenal.</h2>
          <div className="h-[1px] w-12 bg-white/30" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillsData.map((group, idx) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group relative bg-white/[0.02] border border-white/5 p-8 rounded-2xl hover:bg-white/[0.05] transition-all hover:border-white/20 hover:shadow-[0_0_30px_rgba(255,255,255,0.05)] overflow-hidden"
            >
              
              {!isMobile && <SkillGeometry color={group.color} geometry={group.geometry} />}

              <h3 className="text-xl font-bold text-white mb-8 tracking-tight flex items-center gap-3 relative z-10">
                <span className="w-8 h-[2px] bg-white/50 block" />
                {group.category}
              </h3>
              
              <div className="flex flex-wrap gap-2.5 relative z-10">
                {group.skills.map((skill) => (
                  <span 
                    key={skill} 
                    className="text-xs font-bold text-gray-300 bg-white/5 border border-white/10 px-3 py-1.5 rounded-lg backdrop-blur-md hover:text-white hover:border-white/30 transition-colors cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
