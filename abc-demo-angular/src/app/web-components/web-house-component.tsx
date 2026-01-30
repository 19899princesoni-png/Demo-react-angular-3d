

import React from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';

function BeautifulHouse() {
  return (
    <group>
      {/* House base */}
      <mesh position={[0, 0.5, 0]} castShadow>
        <boxGeometry args={[3, 1, 2]} />
        <meshStandardMaterial color="#26c6da" /> {/* Modern teal */}
      </mesh>
      {/* Roof */}
      <mesh position={[0, 1.1, 0]} castShadow>
        <boxGeometry args={[3.2, 0.2, 2.2]} />
        <meshStandardMaterial color="#fafafa" /> {/* White roof */}
      </mesh>
      {/* Door */}
      <mesh position={[-1, 0.3, 1.01]} castShadow>
        <boxGeometry args={[0.4, 0.6, 0.04]} />
        <meshStandardMaterial color="#004d40" /> {/* Teal dark */}
      </mesh>
      {/* Windows */}
      <mesh position={[0.7, 0.7, 1.01]} castShadow>
        <boxGeometry args={[0.6, 0.4, 0.04]} />
        <meshStandardMaterial color="#e1f5fe" /> {/* Light blue */}
      </mesh>
      <mesh position={[-0.7, 0.7, 1.01]} castShadow>
        <boxGeometry args={[0.6, 0.4, 0.04]} />
        <meshStandardMaterial color="#e1f5fe" />
      </mesh>
      {/* Garage */}
      <mesh position={[1.7, 0.35, 0.7]} castShadow>
        <boxGeometry args={[0.6, 0.5, 1]} />
        <meshStandardMaterial color="#80cbc4" /> {/* Teal light */}
      </mesh>
      {/* Garage door */}
      <mesh position={[1.7, 0.25, 1.21]} castShadow>
        <boxGeometry args={[0.6, 0.3, 0.02]} />
        <meshStandardMaterial color="#00838f" /> {/* Teal accent */}
      </mesh>
      {/* Driveway */}
      <mesh position={[1.7, -0.05, 2]} receiveShadow>
        <boxGeometry args={[0.8, 0.02, 1.2]} />
        <meshStandardMaterial color="#b0bec5" />
      </mesh>
      {/* Car */}
      <group position={[1.7, 0.09, 2.3]}>
        {/* Car body */}
        <mesh castShadow>
          <boxGeometry args={[0.5, 0.15, 0.25]} />
          <meshStandardMaterial color="#1976d2" metalness={0.7} roughness={0.3} />
        </mesh>
        {/* Car roof */}
        <mesh position={[0, 0.09, 0]} castShadow>
          <boxGeometry args={[0.3, 0.07, 0.25]} />
          <meshStandardMaterial color="#90caf9" />
        </mesh>
        {/* Wheels */}
        <mesh position={[-0.18, -0.08, 0.09]} castShadow>
          <cylinderGeometry args={[0.04, 0.04, 0.05, 16]} />
          <meshStandardMaterial color="#222" />
        </mesh>
        <mesh position={[0.18, -0.08, 0.09]} castShadow>
          <cylinderGeometry args={[0.04, 0.04, 0.05, 16]} />
          <meshStandardMaterial color="#222" />
        </mesh>
        <mesh position={[-0.18, -0.08, -0.09]} castShadow>
          <cylinderGeometry args={[0.04, 0.04, 0.05, 16]} />
          <meshStandardMaterial color="#222" />
        </mesh>
        <mesh position={[0.18, -0.08, -0.09]} castShadow>
          <cylinderGeometry args={[0.04, 0.04, 0.05, 16]} />
          <meshStandardMaterial color="#222" />
        </mesh>
      </group>
      {/* Fence */}
      <group>
        {[...Array(8)].map((_, i) => (
          <mesh key={i} position={[-2 + i * 0.6, 0.3, 2.3]} castShadow>
            <boxGeometry args={[0.1, 0.6, 0.05]} />
            <meshStandardMaterial color="#a1887f" />
          </mesh>
        ))}
      </group>
      {/* Mailbox */}
      <group position={[-2.5, 0.2, 2.2]}>
        <mesh castShadow>
          <boxGeometry args={[0.15, 0.15, 0.25]} />
          <meshStandardMaterial color="#c62828" />
        </mesh>
        <mesh position={[0, -0.15, 0]} castShadow>
          <cylinderGeometry args={[0.03, 0.03, 0.3, 12]} />
          <meshStandardMaterial color="#757575" />
        </mesh>
      </group>
      {/* Garden */}
      <mesh position={[0, -0.05, 0]} receiveShadow>
        <cylinderGeometry args={[5, 5, 0.1, 50]} />
        <meshStandardMaterial color="#a5d6a7" />
      </mesh>
      {/* Path to door */}
      <mesh position={[-1, -0.04, 1.5]} receiveShadow>
        <boxGeometry args={[0.3, 0.02, 0.5]} />
        <meshStandardMaterial color="#d2b48c" />
      </mesh>
      {/* Tree */}
      <group position={[2.5, 0.5, -1.5]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.08, 0.08, 0.7, 12]} />
          <meshStandardMaterial color="#8d5524" />
        </mesh>
        <mesh position={[0, 0.7, 0]} castShadow>
          <sphereGeometry args={[0.3, 18, 18]} />
          <meshStandardMaterial color="#388e3c" />
        </mesh>
      </group>
      {/* Flowers */}
      <mesh position={[-1.5, 0.02, 1.5]} castShadow>
        <sphereGeometry args={[0.06, 12, 12]} />
        <meshStandardMaterial color="#f06292" />
      </mesh>
      <mesh position={[-1.7, 0.02, 1.7]} castShadow>
        <sphereGeometry args={[0.06, 12, 12]} />
        <meshStandardMaterial color="#fbc02d" />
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
