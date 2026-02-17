import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

function BarberPole(props: any) {
  const meshRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.02;
      // Gentle floating/bobbing
      meshRef.current.position.y = Math.sin(state.clock.elapsedTime) * 0.2;
    }
  });

  return (
    <group ref={meshRef} {...props}>
      {/* Pole Body */}
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[0.4, 0.4, 3, 32]} />
        <meshStandardMaterial 
          color="#ffffff" 
          roughness={0.1} 
          metalness={0.8}
        />
      </mesh>
      
      {/* Red Stripe (Spiral) */}
      <mesh position={[0, 0, 0]}>
        <torusGeometry args={[0.41, 0.05, 16, 100]} />
        <meshStandardMaterial color="#ef4444" emissive="#500000" />
      </mesh>
      
      {/* Blue Stripe (Spiral - simplified as rings for this low-poly demo) */}
      <mesh position={[0, 0.5, 0]} rotation={[0.5, 0, 0]}>
         <torusGeometry args={[0.42, 0.05, 16, 100]} />
         <meshStandardMaterial color="#3b82f6" emissive="#000050" />
      </mesh>
      <mesh position={[0, -0.5, 0]} rotation={[-0.5, 0, 0]}>
         <torusGeometry args={[0.42, 0.05, 16, 100]} />
         <meshStandardMaterial color="#ef4444" emissive="#500000" />
      </mesh>

      {/* Caps */}
      <mesh position={[0, 1.6, 0]}>
        <sphereGeometry args={[0.5, 32, 32]} />
        <meshStandardMaterial color="#D4AF37" metalness={1} roughness={0.2} />
      </mesh>
      <mesh position={[0, -1.6, 0]}>
        <sphereGeometry args={[0.5, 32, 32]} />
        <meshStandardMaterial color="#D4AF37" metalness={1} roughness={0.2} />
      </mesh>
    </group>
  );
}

function Scissors(props: any) {
  const group = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (group.current) {
      // Rotate slowly
      group.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.5) * 0.1 - 0.5;
    }
  });

  return (
    <group ref={group} {...props}>
      <mesh position={[0.2, 0, 0]} rotation={[0, 0, 0.1]}>
        <boxGeometry args={[0.1, 2, 0.05]} />
        <meshStandardMaterial color="#C0C0C0" metalness={0.9} roughness={0.1} />
      </mesh>
      <mesh position={[-0.2, 0, 0]} rotation={[0, 0, -0.1]}>
        <boxGeometry args={[0.1, 2, 0.05]} />
        <meshStandardMaterial color="#C0C0C0" metalness={0.9} roughness={0.1} />
      </mesh>
      <mesh position={[0, 0.2, 0.05]}>
        <cylinderGeometry args={[0.05, 0.05, 0.1]} />
        <meshStandardMaterial color="#D4AF37" />
      </mesh>
    </group>
  );
}

export function ThreeHero() {
  return (
    <div className="absolute inset-0 z-0 pointer-events-none">
      <Canvas camera={{ position: [0, 0, 6], fov: 45 }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} color="#D4AF37" />
        <pointLight position={[-10, -10, -10]} intensity={0.5} color="blue" />
        
        <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
          <BarberPole position={[2.5, 0, 0]} rotation={[0, 0, 0.2]} />
        </Float>
        
        <Float speed={3} rotationIntensity={1} floatIntensity={0.5}>
           <Scissors position={[-2.5, 1, -1]} scale={0.8} />
        </Float>

        <Sparkles count={50} scale={10} size={2} speed={0.4} opacity={0.2} color="#D4AF37" />
        
        <Environment preset="city" />
      </Canvas>
    </div>
  );
}
