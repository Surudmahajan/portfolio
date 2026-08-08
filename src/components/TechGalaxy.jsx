import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Stars, Float } from '@react-three/drei';
import * as THREE from 'three';

function ParticleField({ count = 2000 }) {
  const mesh = useRef();
  
  const particlesPosition = useMemo(() => {
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 20; // x
      positions[i * 3 + 1] = (Math.random() - 0.5) * 20; // y
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10; // z
    }
    return positions;
  }, [count]);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (mesh.current) {
      mesh.current.rotation.y = time * 0.05;
      mesh.current.rotation.x = time * 0.02;
    }
  });

  return (
    <points ref={mesh}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={particlesPosition.length / 3}
          array={particlesPosition}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial size={0.02} color="#ffffff" transparent opacity={0.4} sizeAttenuation={true} />
    </points>
  );
}

function FloatingTechNodes() {
  const nodes = useMemo(() => {
    return Array.from({ length: 15 }).map((_, i) => ({
      position: [
        (Math.random() - 0.5) * 20,
        (Math.random() - 0.5) * 20,
        (Math.random() - 0.5) * 10 - 5
      ],
      scale: Math.random() * 0.15 + 0.05
    }));
  }, []);

  return (
    <>
      {nodes.map((node, i) => (
        <Float key={i} speed={2} rotationIntensity={2} floatIntensity={3}>
          <mesh position={node.position} scale={node.scale}>
            <octahedronGeometry args={[1, 0]} />
            <meshBasicMaterial color="#ffffff" wireframe transparent opacity={0.15} />
          </mesh>
        </Float>
      ))}
    </>
  );
}

function CursorSpotlight() {
  const lightRef = useRef();
  useFrame((state) => {
    const x = (state.pointer.x * state.viewport.width) / 2;
    const y = (state.pointer.y * state.viewport.height) / 2;
    if (lightRef.current) {
      lightRef.current.position.x += (x - lightRef.current.position.x) * 0.1;
      lightRef.current.position.y += (y - lightRef.current.position.y) * 0.1;
    }
  });

  return <pointLight ref={lightRef} position={[0, 0, 5]} intensity={3} color="#4fa4ff" distance={30} />;
}

function GlobalTorus() {
  const meshRef = useRef();
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.getElapsedTime() * 0.05;
      meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.02;
    }
  });

  return (
    <mesh ref={meshRef} position={[0, -5, -25]}>
      <torusKnotGeometry args={[18, 4, 300, 64]} />
      <meshBasicMaterial color="#ffffff" wireframe transparent opacity={0.03} />
    </mesh>
  );
}

export default function TechGalaxy() {
  return (
    <div className="fixed inset-0 w-full h-full -z-10 bg-[#020202] pointer-events-auto">
      <Canvas camera={{ position: [0, 0, 8], fov: 60 }}>
        <fog attach="fog" args={['#020202', 10, 40]} />
        <ambientLight intensity={0.5} />
        <CursorSpotlight />
        <GlobalTorus />
        <Stars radius={150} depth={50} count={4000} factor={4} saturation={0} fade speed={1} />
        <ParticleField count={1500} />
        <FloatingTechNodes />
      </Canvas>
    </div>
  );
}
