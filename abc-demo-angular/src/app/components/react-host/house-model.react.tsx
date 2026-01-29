

import React from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';


function BeautifulHouse() {
  // A beautiful, visually rich modern house with more details
  return (
    <group>
      {/* Main house body with two-tone walls */}
      <mesh position={[0, 0.5, 0]} castShadow>
        <boxGeometry args={[3, 1, 2.2]} />
        <meshStandardMaterial color="#f5f5f5" />
      </mesh>
      <mesh position={[-1.1, 0.7, 1.11]} castShadow>
        <boxGeometry args={[0.7, 0.6, 0.04]} />
        <meshStandardMaterial color="#e0c097" />
      </mesh>
      {/* Glass front wall with frame */}
      <mesh position={[0.6, 0.7, 1.11]} castShadow>
        <boxGeometry args={[1.6, 0.6, 0.04]} />
        <meshPhysicalMaterial color="#b3e5fc" roughness={0.05} metalness={0.7} transmission={0.9} thickness={0.2} />
      </mesh>
      <mesh position={[0.6, 0.7, 1.13]} castShadow>
        <boxGeometry args={[1.62, 0.62, 0.01]} />
        <meshStandardMaterial color="#888" />
      </mesh>
      {/* Flat roof with overhang and skylight */}
      <mesh position={[0, 1.2, 0]} castShadow>
        <boxGeometry args={[3.4, 0.12, 2.6]} />
        <meshStandardMaterial color="#222" roughness={0.3} metalness={0.7} />
      </mesh>
      <mesh position={[0.7, 1.25, 0.5]} castShadow>
        <boxGeometry args={[0.7, 0.05, 0.7]} />
        <meshPhysicalMaterial color="#b3e5fc" roughness={0.05} metalness={0.7} transmission={0.9} thickness={0.1} />
      </mesh>
      {/* Balcony with glass railing and planters */}
      <mesh position={[1.1, 1.05, 1.11]} castShadow>
        <boxGeometry args={[0.8, 0.1, 0.3]} />
        <meshStandardMaterial color="#bdbdbd" />
      </mesh>
      <mesh position={[1.1, 1.18, 1.23]} castShadow>
        <boxGeometry args={[0.8, 0.08, 0.02]} />
        <meshPhysicalMaterial color="#b3e5fc" roughness={0.1} metalness={0.5} transmission={0.7} thickness={0.1} />
      </mesh>
      <mesh position={[1.3, 1.1, 1.3]} castShadow>
        <boxGeometry args={[0.2, 0.08, 0.08]} />
        <meshStandardMaterial color="#43a047" />
      </mesh>
      {/* Door with metallic handle and step */}
      <mesh position={[0, 0.35, 1.11]} castShadow>
        <boxGeometry args={[0.3, 0.5, 0.04]} />
        <meshStandardMaterial color="#8d5524" />
      </mesh>
      <mesh position={[0.13, 0.35, 1.15]} castShadow>
        <sphereGeometry args={[0.025, 16, 16]} />
        <meshStandardMaterial color="#e2c275" metalness={0.8} />
      </mesh>
      <mesh position={[0, 0.13, 1.13]} castShadow>
        <boxGeometry args={[0.4, 0.08, 0.1]} />
        <meshStandardMaterial color="#bfa77a" />
      </mesh>
      {/* Windows with frames and flower boxes */}
      <mesh position={[-0.7, 0.9, 1.11]} castShadow>
        <boxGeometry args={[0.5, 0.3, 0.04]} />
        <meshPhysicalMaterial color="#b3e5fc" roughness={0.1} metalness={0.5} transmission={0.8} thickness={0.1} />
      </mesh>
      <mesh position={[-0.7, 0.8, 1.18]} castShadow>
        <boxGeometry args={[0.5, 0.08, 0.08]} />
        <meshStandardMaterial color="#43a047" />
      </mesh>
      <mesh position={[0.7, 0.9, 1.11]} castShadow>
        <boxGeometry args={[0.5, 0.3, 0.04]} />
        <meshPhysicalMaterial color="#b3e5fc" roughness={0.1} metalness={0.5} transmission={0.8} thickness={0.1} />
      </mesh>
      <mesh position={[0.7, 0.8, 1.18]} castShadow>
        <boxGeometry args={[0.5, 0.08, 0.08]} />
        <meshStandardMaterial color="#43a047" />
      </mesh>
      {/* Modern pillar */}
      <mesh position={[-1.35, 0.7, 1.11]} castShadow>
        <cylinderGeometry args={[0.05, 0.05, 0.7, 16]} />
        <meshStandardMaterial color="#757575" />
      </mesh>
      {/* Minimalist garden with path and lights */}
      <mesh position={[0, -0.05, 0]} receiveShadow>
        <cylinderGeometry args={[5, 5, 0.1, 50]} />
        <meshStandardMaterial color="#a5d6a7" />
      </mesh>
      <mesh position={[0, -0.04, 1.5]} receiveShadow>
        <cylinderGeometry args={[0.25, 0.4, 1.2, 32]} />
        <meshStandardMaterial color="#d2b48c" />
      </mesh>
      <mesh position={[-0.5, 0.02, 1.5]} castShadow>
        <cylinderGeometry args={[0.03, 0.03, 0.2, 12]} />
        <meshStandardMaterial color="#fffde4" emissive="#fffde4" emissiveIntensity={0.7} />
      </mesh>
      <mesh position={[0.5, 0.02, 1.5]} castShadow>
        <cylinderGeometry args={[0.03, 0.03, 0.2, 12]} />
        <meshStandardMaterial color="#fffde4" emissive="#fffde4" emissiveIntensity={0.7} />
      </mesh>
      {/* Modern tree with shadow and flowers */}
      <mesh position={[2, 0.5, -1.5]} castShadow>
        <cylinderGeometry args={[0.08, 0.08, 0.7, 12]} />
        <meshStandardMaterial color="#8d5524" />
      </mesh>
      <mesh position={[2, 1.1, -1.5]} castShadow>
        <sphereGeometry args={[0.3, 18, 18]} />
        <meshStandardMaterial color="#388e3c" />
      </mesh>
      <mesh position={[2.1, 1.3, -1.3]} castShadow>
        <sphereGeometry args={[0.06, 12, 12]} />
        <meshStandardMaterial color="#f06292" />
      </mesh>
      <mesh position={[1.9, 1.3, -1.7]} castShadow>
        <sphereGeometry args={[0.06, 12, 12]} />
        <meshStandardMaterial color="#fbc02d" />
      </mesh>
      {/* Modern car with metallic paint and glass */}
      <mesh position={[-1.5, 0.18, 1.2]} castShadow>
        <boxGeometry args={[0.6, 0.18, 0.25]} />
        <meshStandardMaterial color="#1976d2" metalness={0.7} roughness={0.3} />
      </mesh>
      <mesh position={[-1.5, 0.23, 1.2]} castShadow>
        <boxGeometry args={[0.4, 0.08, 0.25]} />
        <meshPhysicalMaterial color="#b3e5fc" roughness={0.1} metalness={0.5} transmission={0.7} thickness={0.05} />
      </mesh>
      <mesh position={[-1.7, 0.09, 1.3]} castShadow>
        <cylinderGeometry args={[0.05, 0.05, 0.08, 16]} />
        <meshStandardMaterial color="#222" />
      </mesh>
      <mesh position={[-1.3, 0.09, 1.3]} castShadow>
        <cylinderGeometry args={[0.05, 0.05, 0.08, 16]} />
        <meshStandardMaterial color="#222" />
      </mesh>
      {/* Outdoor lights */}
      <mesh position={[-0.25, 1.1, 1.23]} castShadow>
        <sphereGeometry args={[0.04, 16, 16]} />
        <meshStandardMaterial color="#fffde4" emissive="#fffde4" emissiveIntensity={0.8} />
      </mesh>
      <mesh position={[0.25, 1.1, 1.23]} castShadow>
        <sphereGeometry args={[0.04, 16, 16]} />
        <meshStandardMaterial color="#fffde4" emissive="#fffde4" emissiveIntensity={0.8} />
      </mesh>
    </group>
  );
}

const HomePage: React.FC = () => {
  return (
    <div className="flex items-center justify-center ml-40 bg-gray-50">
      <div className="w-[800px] h-[800px] bg-white rounded-2xl  flex items-center justify-center ">
        <Canvas camera={{ position: [10, 10, 8], fov: 40 }} shadows>
          <ambientLight intensity={0.7} />
          <directionalLight position={[5, 10, 7]} intensity={1} castShadow />
          <BeautifulHouse />
          <gridHelper args={[10, 10, '#bbb', '#ddd']} />
          <axesHelper args={[5]} />
          <OrbitControls enablePan={true} enableZoom={true} enableRotate={true} />
        </Canvas>
      </div>
    </div>
  );
};

export default HomePage;
