import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { Canvas, useFrame } from '@react-three/fiber';

function TimelineTube() {
  const mesh = useRef();
  useFrame((state) => {
    if (mesh.current) {
      mesh.current.rotation.y = state.clock.getElapsedTime() * 0.2;
      mesh.current.rotation.x = Math.sin(state.clock.getElapsedTime() * 0.5) * 0.05;
    }
  });

  return (
    <mesh ref={mesh}>
      <cylinderGeometry args={[0.3, 0.3, 10, 8, 32, true]} />
      <meshBasicMaterial color="#ffffff" wireframe transparent opacity={0.15} />
    </mesh>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="py-32 relative bg-transparent">
      <div className="container mx-auto px-6 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-20"
        >
          <h2 className="text-3xl font-bold tracking-tight text-white mb-4 drop-shadow-lg">Professional Timeline.</h2>
          <div className="h-[1px] w-12 bg-white/30" />
        </motion.div>

        <div className="relative ml-2 md:ml-6 pb-8">
          
          {/* 3D Timeline replacing standard border */}
          <div className="absolute -left-12 md:-left-8 top-0 bottom-0 w-20 pointer-events-none opacity-50">
            <Canvas camera={{ position: [0, 0, 8] }}>
              <ambientLight intensity={1} />
              <TimelineTube />
            </Canvas>
          </div>

          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="mb-10 ml-12 md:ml-20 relative"
          >
            {/* Timeline Glowing Dot */}
            <div className="absolute -left-[64px] md:-left-[93px] top-6 w-3 h-3 rounded-full bg-white shadow-[0_0_20px_rgba(255,255,255,1)]" />
            
            <div className="bg-white/[0.02] backdrop-blur-md border border-white/5 p-8 rounded-3xl hover:border-white/20 transition-all hover:bg-white/[0.04]">
              <span className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-3 block">Internship</span>
              <h3 className="text-2xl font-bold text-white mb-2 tracking-tight">Python & Web Development Intern</h3>
              <p className="text-gray-400 font-medium mb-8">Conscript HR Advisors Pvt. Ltd.</p>
              
              <ul className="space-y-4">
                {[
                  "Developed production-ready responsive websites",
                  "Used Velo JavaScript for advanced functionality",
                  "Built CMS-driven dynamic pages",
                  "Optimized mobile responsiveness",
                  "Implemented scalable CMS architectures",
                  "Assigned Python development responsibilities during the internship"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-4 text-gray-400 text-sm md:text-base font-light leading-relaxed">
                    <span className="text-white mt-2 w-1.5 h-1.5 rounded-full bg-white/30 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
