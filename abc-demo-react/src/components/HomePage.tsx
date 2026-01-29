

import React from 'react';

import { AnimatedGrass } from './AnimatedGrass';
import { OrbitControls } from '@react-three/drei';


import { useRef } from 'react';
import * as THREE from 'three';

import { useFrame, Canvas } from '@react-three/fiber';

function AnimatedElements() {
  // Animated windmill, clouds, birds, and sun
  const windmillRef = useRef<THREE.Mesh>(null);
  const cloud1Ref = useRef<THREE.Group>(null);
  const cloud2Ref = useRef<THREE.Group>(null);
  const birdRef = useRef<THREE.Group>(null);
  const sunRef = useRef<THREE.Mesh>(null);
  useFrame((state, delta) => {
    // Windmill rotation
    if (windmillRef.current) windmillRef.current.rotation.z += delta * 2;
    // Clouds move
    if (cloud1Ref.current) cloud1Ref.current.position.x += delta * 0.2;
    if (cloud2Ref.current) cloud2Ref.current.position.x -= delta * 0.15;
    // Birds fly in a circle
    if (birdRef.current) {
      const t = state.clock.getElapsedTime();
      birdRef.current.position.x = Math.sin(t) * 2.5;
      birdRef.current.position.y = 2.5 + Math.cos(t) * 0.5;
      birdRef.current.position.z = Math.cos(t) * 2.5;
    }
    // Sun moves in an arc
    if (sunRef.current) {
      const t = state.clock.getElapsedTime();
      sunRef.current.position.x = Math.sin(t * 0.1) * 4;
      sunRef.current.position.y = 3 + Math.cos(t * 0.1) * 1.5;
    }
  });
  return (
    <group>
      {/* Windmill */}
      <group position={[-2.8, 1.1, -2.2]}>
        <mesh position={[0, 0.4, 0]}>
          <cylinderGeometry args={[0.07, 0.07, 0.8, 12]} />
          <meshStandardMaterial color="#b0b0b0" />
        </mesh>
        <mesh ref={windmillRef} position={[0, 0.85, 0]}>
          <cylinderGeometry args={[0.02, 0.02, 0.5, 8]} />
          <meshStandardMaterial color="#888" />
        </mesh>
        {/* Blades */}
        {[0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2].map((r, i) => (
          <mesh
            key={i}
            ref={i === 0 ? windmillRef : undefined}
            position={[0, 1.05, 0]}
            rotation={[0, 0, r]}
          >
            <boxGeometry args={[0.02, 0.25, 0.08]} />
            <meshStandardMaterial color="#fff" />
          </mesh>
        ))}
      </group>
      {/* Cloud 1 */}
      <group ref={cloud1Ref} position={[-3, 3.2, -2]}>
        <mesh>
          <sphereGeometry args={[0.25, 12, 12]} />
          <meshStandardMaterial color="#fff" />
        </mesh>
        <mesh position={[0.3, 0, 0]}>
          <sphereGeometry args={[0.18, 12, 12]} />
          <meshStandardMaterial color="#fff" />
        </mesh>
        <mesh position={[-0.3, 0, 0]}>
          <sphereGeometry args={[0.18, 12, 12]} />
          <meshStandardMaterial color="#fff" />
        </mesh>
      </group>
      {/* Cloud 2 */}
      <group ref={cloud2Ref} position={[3, 2.8, 2]}>
        <mesh>
          <sphereGeometry args={[0.22, 12, 12]} />
          <meshStandardMaterial color="#fff" />
        </mesh>
        <mesh position={[0.22, 0, 0]}>
          <sphereGeometry args={[0.13, 12, 12]} />
          <meshStandardMaterial color="#fff" />
        </mesh>
        <mesh position={[-0.22, 0, 0]}>
          <sphereGeometry args={[0.13, 12, 12]} />
          <meshStandardMaterial color="#fff" />
        </mesh>
      </group>
      {/* Bird */}
      <group ref={birdRef} position={[0, 2.5, 0]}>
        <mesh>
          <sphereGeometry args={[0.05, 8, 8]} />
          <meshStandardMaterial color="#222" />
        </mesh>
        <mesh position={[0.08, 0, 0]}>
          <boxGeometry args={[0.12, 0.02, 0.04]} />
          <meshStandardMaterial color="#444" />
        </mesh>
      </group>
      {/* Sun */}
      <mesh ref={sunRef} position={[4, 3, 0]}>
        <sphereGeometry args={[0.35, 20, 20]} />
        <meshStandardMaterial color="#ffe066" emissive="#ffe066" emissiveIntensity={0.8} />
      </mesh>
    </group>
  );
}
// House component: wraps all 3D elements and AnimatedElements in a single <group>
function House() {
  return (
    <group>
      {/* Animated elements: windmill, clouds, birds, sun */}
      <AnimatedElements />
      {/* Lawn */}
      <mesh position={[0, -0.05, 0]} receiveShadow>
        <cylinderGeometry args={[5, 5, 0.1, 50]} />
        <meshStandardMaterial color="#7ec850" />
      </mesh>
      {/* Driveway */}
      <mesh position={[-1.5, -0.049, 2.2]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <cylinderGeometry args={[0.45, 0.7, 2.2, 32]} />
        <meshStandardMaterial color="#b0b0b0" />
      </mesh>
      {/* Pathway */}
      <mesh position={[0, -0.048, 2.1]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <cylinderGeometry args={[0.25, 0.4, 1.2, 32]} />
        <meshStandardMaterial color="#d2b48c" />
      </mesh>
      {/* Modern gate */}
      <mesh position={[0, 0.35, 2.8]} castShadow>
        <boxGeometry args={[2.2, 0.7, 0.08]} />
        <meshStandardMaterial color="#444" metalness={0.7} roughness={0.4} />
      </mesh>
      {/* Fence left */}
      <mesh position={[-1.3, 0.35, 2.8]} castShadow>
        <boxGeometry args={[0.2, 0.7, 0.08]} />
        <meshStandardMaterial color="#888" />
      </mesh>
      {/* Fence right */}
      <mesh position={[1.3, 0.35, 2.8]} castShadow>
        <boxGeometry args={[0.2, 0.7, 0.08]} />
        <meshStandardMaterial color="#888" />
      </mesh>
      {/* Mailbox */}
      <mesh position={[-2.2, 0.25, 2.7]} castShadow>
        <boxGeometry args={[0.18, 0.18, 0.3]} />
        <meshStandardMaterial color="#c1440e" />
      </mesh>
      {/* Mailbox flag */}
      <mesh position={[-2.12, 0.35, 2.85]} rotation={[0, 0, Math.PI / 6]} castShadow>
        <boxGeometry args={[0.02, 0.08, 0.12]} />
        <meshStandardMaterial color="#e53935" />
      </mesh>
      <mesh position={[-2.2, 0.45, 2.7]} castShadow>
        <boxGeometry args={[0.12, 0.12, 0.12]} />
        <meshStandardMaterial color="#fff" />
      </mesh>
      {/* Lamp post */}
      <mesh position={[2.2, 0.5, 2.7]} castShadow>
        <cylinderGeometry args={[0.04, 0.04, 1, 12]} />
        <meshStandardMaterial color="#888" />
      </mesh>
      <mesh position={[2.2, 1.1, 2.7]} castShadow>
        <sphereGeometry args={[0.08, 16, 16]} />
        <meshStandardMaterial color="#fffde4" emissive="#fffde4" emissiveIntensity={0.8} />
      </mesh>
      {/* Car */}
      <mesh position={[-1.5, 0.18, 1.2]} castShadow>
        <boxGeometry args={[0.5, 0.18, 0.22]} />
        <meshStandardMaterial color="#1976d2" />
      </mesh>
      {/* Car windows */}
      <mesh position={[-1.5, 0.23, 1.2]} castShadow>
        <boxGeometry args={[0.3, 0.08, 0.22]} />
        <meshStandardMaterial color="#b3e5fc" transparent opacity={0.7} />
      </mesh>
      {/* Car wheels */}
      <mesh position={[-1.65, 0.09, 1.3]} castShadow>
        <cylinderGeometry args={[0.04, 0.04, 0.08, 16]} />
        <meshStandardMaterial color="#222" />
      </mesh>
      <mesh position={[-1.35, 0.09, 1.3]} castShadow>
        <cylinderGeometry args={[0.04, 0.04, 0.08, 16]} />
        <meshStandardMaterial color="#222" />
      </mesh>
      {/* Garage */}
      <mesh position={[-1.5, 0.8, -1.2]} castShadow>
        <boxGeometry args={[0.9, 1, 1.2]} />
        <meshStandardMaterial color="#e0e0e0" />
      </mesh>
      {/* Garage door */}
      <mesh position={[-1.5, 0.45, -1.8]} castShadow>
        <boxGeometry args={[0.8, 0.7, 0.05]} />
        <meshStandardMaterial color="#b0b0b0" />
      </mesh>
      {/* House base */}
      <mesh position={[0, 0.8, 0]} castShadow>
        <boxGeometry args={[2.5, 1.4, 2]} />
        <meshStandardMaterial color="#f3ede4" />
      </mesh>
      {/* Balcony */}
      <mesh position={[0.7, 1.3, -1.01]} castShadow>
        <boxGeometry args={[0.7, 0.1, 0.3]} />
        <meshStandardMaterial color="#e0c9a6" />
      </mesh>
      {/* Balcony railing */}
      <mesh position={[0.7, 1.45, -1.01]} castShadow>
        <boxGeometry args={[0.7, 0.05, 0.05]} />
        <meshStandardMaterial color="#b0b0b0" />
      </mesh>
      {/* Porch */}
      <mesh position={[0, 0.25, 1.15]} castShadow>
        <boxGeometry args={[1.2, 0.2, 0.5]} />
        <meshStandardMaterial color="#e0c9a6" />
      </mesh>
      {/* Porch steps */}
      <mesh position={[0, 0.1, 1.45]} castShadow>
        <boxGeometry args={[0.7, 0.1, 0.2]} />
        <meshStandardMaterial color="#bfa77a" />
      </mesh>
      {/* Porch columns */}
      <mesh position={[-0.5, 0.5, 1.35]} castShadow>
        <cylinderGeometry args={[0.06, 0.06, 0.6, 16]} />
        <meshStandardMaterial color="#f3ede4" />
      </mesh>
      <mesh position={[0.5, 0.5, 1.35]} castShadow>
        <cylinderGeometry args={[0.06, 0.06, 0.6, 16]} />
        <meshStandardMaterial color="#f3ede4" />
      </mesh>
      {/* Roof with overhang and tile effect */}
      <mesh position={[0, 1.7, 0]} rotation={[0, Math.PI / 4, 0]} castShadow>
        <coneGeometry args={[2.1, 1.1, 4]} />
        <meshStandardMaterial color="#a9441a" />
      </mesh>
      {/* Roof over porch */}
      <mesh position={[0, 1.25, 1.15]} rotation={[-Math.PI / 2.5, 0, 0]} castShadow>
        <boxGeometry args={[1.3, 0.08, 0.5]} />
        <meshStandardMaterial color="#a9441a" />
      </mesh>
      {/* Chimney */}
      <mesh position={[0.8, 2.1, -0.3]} castShadow>
        <boxGeometry args={[0.18, 0.5, 0.18]} />
        <meshStandardMaterial color="#a0522d" />
      </mesh>
      {/* Door */}
      <mesh position={[0, 0.5, 1.41]} castShadow>
        <boxGeometry args={[0.35, 0.6, 0.05]} />
        <meshStandardMaterial color="#8b5c2a" />
      </mesh>
      {/* Door handle */}
      <mesh position={[0.13, 0.5, 1.46]} castShadow>
        <sphereGeometry args={[0.025, 16, 16]} />
        <meshStandardMaterial color="#e2c275" />
      </mesh>
      {/* Outdoor lights */}
      <mesh position={[-0.25, 0.8, 1.46]} castShadow>
        <sphereGeometry args={[0.04, 16, 16]} />
        <meshStandardMaterial color="#fffde4" emissive="#fffde4" emissiveIntensity={0.7} />
      </mesh>
      <mesh position={[0.25, 0.8, 1.46]} castShadow>
        <sphereGeometry args={[0.04, 16, 16]} />
        <meshStandardMaterial color="#fffde4" emissive="#fffde4" emissiveIntensity={0.7} />
      </mesh>
      {/* Left window frame */}
      <mesh position={[-0.7, 1.1, 1.01]} castShadow>
        <boxGeometry args={[0.38, 0.38, 0.07]} />
        <meshStandardMaterial color="#b0b0b0" />
      </mesh>
      {/* Left window glass */}
      <mesh position={[-0.7, 1.1, 1.05]} castShadow>
        <boxGeometry args={[0.28, 0.28, 0.01]} />
        <meshStandardMaterial color="#b3e5fc" transparent opacity={0.7} />
      </mesh>
      {/* Right window frame */}
      <mesh position={[0.7, 1.1, 1.01]} castShadow>
        <boxGeometry args={[0.38, 0.38, 0.07]} />
        <meshStandardMaterial color="#b0b0b0" />
      </mesh>
      {/* Right window glass */}
      <mesh position={[0.7, 1.1, 1.05]} castShadow>
        <boxGeometry args={[0.28, 0.28, 0.01]} />
        <meshStandardMaterial color="#b3e5fc" transparent opacity={0.7} />
      </mesh>
      {/* Flower beds */}
      <mesh position={[-1.1, 0.15, 1.3]} castShadow>
        <boxGeometry args={[0.5, 0.1, 0.18]} />
        <meshStandardMaterial color="#a3d977" />
      </mesh>
      <mesh position={[1.1, 0.15, 1.3]} castShadow>
        <boxGeometry args={[0.5, 0.1, 0.18]} />
        <meshStandardMaterial color="#a3d977" />
      </mesh>
      {/* Bushes */}
      <mesh position={[-1.7, 0.18, 1.2]} castShadow>
        <sphereGeometry args={[0.22, 16, 16]} />
        <meshStandardMaterial color="#388e3c" />
      </mesh>
      <mesh position={[1.7, 0.18, 1.2]} castShadow>
        <sphereGeometry args={[0.22, 16, 16]} />
        <meshStandardMaterial color="#388e3c" />
      </mesh>
      {/* Tree trunk */}
      <mesh position={[-2.5, 0.45, -0.8]} castShadow>
        <cylinderGeometry args={[0.08, 0.12, 0.7, 12]} />
        <meshStandardMaterial color="#8d5524" />
      </mesh>
      {/* Tree foliage */}
      <mesh position={[-2.5, 1.1, -0.8]} castShadow>
        <sphereGeometry args={[0.38, 18, 18]} />
        <meshStandardMaterial color="#3e9446" />
      </mesh>
      {/* Tree trunk right */}
      <mesh position={[2.5, 0.45, -0.8]} castShadow>
        <cylinderGeometry args={[0.08, 0.12, 0.7, 12]} />
        <meshStandardMaterial color="#8d5524" />
      </mesh>
      {/* Tree foliage right */}
      <mesh position={[2.5, 1.1, -0.8]} castShadow>
        <sphereGeometry args={[0.38, 18, 18]} />
        <meshStandardMaterial color="#3e9446" />
      </mesh>
    </group>
  );
}

const HomePage: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen ">
      <div className="w-[800px] h-[600px] bg-white rounded-2xl ">
        <Canvas camera={{ position: [10, 10, 4], fov: 40 }} shadows>
          <ambientLight intensity={0.5} />
          {/* Sunlight with warm color and soft shadow */}
          <directionalLight
            position={[8, 12, 10]}
            intensity={1.2}
            castShadow
            color="#ffe066"
            shadow-mapSize-width={2048}
            shadow-mapSize-height={2048}
            shadow-bias={-0.0005}
          />
          {/* Animated grass effect: a transparent green plane with a subtle sine wave animation */}
          <AnimatedGrass />
          <House />
          {/* Water pond for realism */}
          <mesh position={[2.5, -0.049, -2.5]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
            <circleGeometry args={[0.7, 32]} />
            <meshPhysicalMaterial color="#aee9f7" transmission={0.7} roughness={0.2} clearcoat={1} clearcoatRoughness={0.1} reflectivity={0.7} />
          </mesh>
          <gridHelper args={[10, 10, '#bbb', '#ddd']} />
          <axesHelper args={[5]} />
          <OrbitControls enablePan={true} enableZoom={true} enableRotate={true} />
        </Canvas>
      </div>
    </div>
  );
};

export default HomePage;
