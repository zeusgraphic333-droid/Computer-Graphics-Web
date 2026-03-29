import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { MeshDistortMaterial, Float, Environment, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

function LiquidMesh() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.05;
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.08;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.5} floatIntensity={1}>
      <mesh ref={meshRef} scale={1.8}>
        <icosahedronGeometry args={[1, 64]} />
        <MeshDistortMaterial
          color="#0a0a0c"
          emissive="#001a22"
          emissiveIntensity={0.2}
          roughness={0.4}
          metalness={0.8}
          distort={0.4}
          speed={1.5}
          clearcoat={1}
          clearcoatRoughness={0.1}
        />
      </mesh>
    </Float>
  );
}

function Particles() {
  return (
    <Sparkles
      count={400}
      scale={12}
      size={1.5}
      speed={0.2}
      opacity={0.3}
      color="#4fd1c5"
      noise={0.5}
    />
  );
}

export function Dreamscape() {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none bg-[#030305]">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 45 }}
        gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}
        dpr={[1, 2]}
      >
        <color attach="background" args={['#030305']} />
        <fog attach="fog" args={['#030305', 3, 10]} />
        
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 5, 5]} intensity={1} color="#4fd1c5" />
        <directionalLight position={[-5, -5, -5]} intensity={0.5} color="#818cf8" />
        
        <LiquidMesh />
        <Particles />
        
        <Environment preset="night" />
      </Canvas>
    </div>
  );
}
