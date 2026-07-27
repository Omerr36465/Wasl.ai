'use client';

import { useRef, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, Stars, Sparkles, MeshDistortMaterial, Sphere, Icosahedron, Torus, TorusKnot } from '@react-three/drei';
import * as THREE from 'three';

function ParticleField() {
  const ref = useRef<THREE.Points>(null);
  const count = 2000;

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 8 + Math.random() * 14;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  }, []);

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.elapsedTime * 0.04;
      ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.1) * 0.1;
    }
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.025}
        color="#00d4ff"
        transparent
        opacity={0.7}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function CoreOrb() {
  const ref = useRef<THREE.Mesh>(null);
  const innerRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.elapsedTime * 0.2;
      ref.current.rotation.x = state.clock.elapsedTime * 0.1;
    }
    if (innerRef.current) {
      innerRef.current.rotation.y = -state.clock.elapsedTime * 0.3;
      innerRef.current.rotation.z = state.clock.elapsedTime * 0.15;
    }
  });

  return (
    <group>
      {/* Outer wireframe icosahedron */}
      <Icosahedron ref={ref} args={[1.6, 1]}>
        <meshBasicMaterial color="#00d4ff" wireframe transparent opacity={0.4} />
      </Icosahedron>

      {/* Distorted glowing core */}
      <Sphere ref={innerRef} args={[1, 64, 64]}>
        <MeshDistortMaterial
          color="#0066ff"
          emissive="#00d4ff"
          emissiveIntensity={0.6}
          roughness={0.1}
          metalness={0.9}
          distort={0.4}
          speed={2}
        />
      </Sphere>

      {/* Inner glow sphere */}
      <Sphere args={[0.5, 32, 32]}>
        <meshBasicMaterial color="#00d4ff" transparent opacity={0.3} />
      </Sphere>
    </group>
  );
}

function OrbitRing({ radius, speed, offset, color }: { radius: number; speed: number; offset: number; color: string }) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.z = state.clock.elapsedTime * speed + offset;
      ref.current.rotation.x = Math.PI / 2 + Math.sin(state.clock.elapsedTime * 0.2) * 0.3;
    }
  });
  return (
    <Torus ref={ref} args={[radius, 0.012, 16, 100]}>
      <meshBasicMaterial color={color} transparent opacity={0.6} />
    </Torus>
  );
}

function FloatingShapes() {
  return (
    <>
      {[
        { pos: [-4, 2, -2] as [number, number, number], size: 0.3, color: '#00d4ff', speed: 1.5 },
        { pos: [4, -1.5, -1] as [number, number, number], size: 0.4, color: '#0066ff', speed: 2 },
        { pos: [-3, -2, 1] as [number, number, number], size: 0.25, color: '#00d4ff', speed: 1.2 },
        { pos: [3.5, 2.5, 0] as [number, number, number], size: 0.35, color: '#2979ff', speed: 1.8 },
        { pos: [0, 3.5, -2] as [number, number, number], size: 0.3, color: '#00d4ff', speed: 2.2 },
      ].map((s, i) => (
        <Float key={i} speed={s.speed} rotationIntensity={2} floatIntensity={2} position={s.pos}>
          <mesh>
            <boxGeometry args={[s.size, s.size, s.size]} />
            <meshStandardMaterial
              color={s.color}
              emissive={s.color}
              emissiveIntensity={0.4}
              metalness={0.8}
              roughness={0.2}
              wireframe={i % 2 === 0}
            />
          </mesh>
        </Float>
      ))}
    </>
  );
}

function DataStream() {
  const ref = useRef<THREE.Points>(null);
  const count = 500;
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 12;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 8;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 6 - 2;
    }
    return arr;
  }, []);

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.elapsedTime * 0.05;
    }
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.04} color="#2979ff" transparent opacity={0.5} sizeAttenuation blending={THREE.AdditiveBlending} depthWrite={false} />
    </points>
  );
}

function CentralKnot() {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.x = state.clock.elapsedTime * 0.3;
      ref.current.rotation.y = state.clock.elapsedTime * 0.2;
    }
  });
  return (
    <TorusKnot ref={ref} args={[2.5, 0.04, 100, 16]}>
      <meshBasicMaterial color="#00d4ff" transparent opacity={0.3} />
    </TorusKnot>
  );
}

function Rig() {
  const { camera, mouse } = useThree();
  useFrame(() => {
    camera.position.x += (mouse.x * 1.5 - camera.position.x) * 0.03;
    camera.position.y += (mouse.y * 1 - camera.position.y) * 0.03;
    camera.lookAt(0, 0, 0);
  });
  return null;
}

export default function Hero3D() {
  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 50 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
    >
      <Rig />
      <ambientLight intensity={0.3} />
      <pointLight position={[5, 5, 5]} intensity={1} color="#00d4ff" />
      <pointLight position={[-5, -5, 3]} intensity={0.8} color="#0066ff" />
      <pointLight position={[0, 0, 5]} intensity={0.5} color="#ffffff" />

      <CoreOrb />
      <CentralKnot />
      <OrbitRing radius={2.2} speed={0.3} offset={0} color="#00d4ff" />
      <OrbitRing radius={2.8} speed={-0.2} offset={1} color="#0066ff" />
      <OrbitRing radius={3.4} speed={0.15} offset={2} color="#2979ff" />
      <FloatingShapes />
      <DataStream />
      <ParticleField />
      <Sparkles count={80} scale={10} size={2} speed={0.4} color="#00d4ff" opacity={0.6} />
      <Stars radius={50} depth={50} count={1500} factor={4} saturation={0} fade speed={1} />
    </Canvas>
  );
}
