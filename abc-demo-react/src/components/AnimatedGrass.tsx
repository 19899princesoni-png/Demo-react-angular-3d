import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export function AnimatedGrass() {
  const meshRef = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (meshRef.current) {
      // Animate the vertices of the plane for a waving grass effect
      const t = state.clock.getElapsedTime();
      const geometry = meshRef.current.geometry as THREE.PlaneGeometry;
      if (geometry && geometry.attributes.position) {
        const pos = geometry.attributes.position;
        for (let i = 0; i < pos.count; i++) {
          const x = pos.getX(i);
          const y = pos.getY(i);
          pos.setZ(i, Math.sin(x * 2 + t * 1.5) * 0.04 + Math.cos(y * 2 + t) * 0.04);
        }
        pos.needsUpdate = true;
        geometry.computeVertexNormals();
      }
    }
  });
  return (
    <mesh ref={meshRef} position={[0, -0.045, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <planeGeometry args={[10, 10, 32, 32]} />
      <meshStandardMaterial color="#7ec850" transparent opacity={0.7} />
    </mesh>
  );
}
