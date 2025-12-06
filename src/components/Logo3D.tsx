import React, { useRef, useState, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Float } from '@react-three/drei';
import * as THREE from 'three';

// Arc component
function LargeArc({ radius, startAngle, endAngle, yPos, color, emissiveIntensity, thickness }: {
  radius: number;
  startAngle: number;
  endAngle: number;
  yPos: number;
  color: string;
  emissiveIntensity: number;
  thickness: number;
}) {
  const geometry = useMemo(() => {
    const curve = new THREE.EllipseCurve(0, 0, radius, radius, startAngle, endAngle, false, 0);
    const points = curve.getPoints(50);
    const path = new THREE.CatmullRomCurve3(points.map(p => new THREE.Vector3(p.x, yPos, p.y)));
    return new THREE.TubeGeometry(path, 64, thickness, 8, false);
  }, [radius, startAngle, endAngle, yPos, thickness]);

  return (
    <mesh geometry={geometry}>
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={emissiveIntensity}
        metalness={0.9}
        roughness={0.1}
      />
    </mesh>
  );
}

// Energy path component
function LargeEnergyPath({ points, isLeft }: { points: THREE.Vector3[]; isLeft: boolean }) {
  const geometry = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3(points);
    return new THREE.TubeGeometry(curve, 48, 0.045, 8, false);
  }, [points]);

  const arrowPosition = isLeft ? points[0] : points[points.length - 1];
  const arrowRotation = isLeft ? -Math.PI / 2 : Math.PI / 2;

  return (
    <group>
      <mesh geometry={geometry}>
        <meshStandardMaterial
          color="#9ca3af"
          emissive="#6b7280"
          emissiveIntensity={0.25}
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>
      <mesh position={arrowPosition} rotation={[0, 0, arrowRotation]}>
        <coneGeometry args={[0.08, 0.16, 8]} />
        <meshStandardMaterial
          color="#9ca3af"
          emissive="#6b7280"
          emissiveIntensity={0.25}
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>
    </group>
  );
}

function EnergyCore() {
  const groupRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.getElapsedTime() * 0.3;
      groupRef.current.rotation.x = Math.sin(state.clock.getElapsedTime() * 0.2) * 0.15;
    }
  });

  const leftPaths = useMemo(() => {
    return [0, 1, 2, 3].map((i) => {
      const yOffset = 0.45 - i * 0.3;
      const startX = -1.8;
      const endX = -0.1;
      return [
        new THREE.Vector3(startX, yOffset, 0),
        new THREE.Vector3(startX + 0.4, yOffset, -0.15),
        new THREE.Vector3(endX - 0.15, yOffset - 0.22, 0),
        new THREE.Vector3(endX, yOffset - 0.3, 0),
      ];
    });
  }, []);

  const rightPaths = useMemo(() => {
    return [0, 1, 2, 3].map((i) => {
      const yOffset = -0.45 + i * 0.3;
      const startX = 0.1;
      const endX = 1.8;
      return [
        new THREE.Vector3(startX, yOffset + 0.3, 0),
        new THREE.Vector3(startX + 0.15, yOffset + 0.22, 0),
        new THREE.Vector3(endX - 0.4, yOffset, -0.15),
        new THREE.Vector3(endX, yOffset, 0),
      ];
    });
  }, []);

  return (
    <Float
      speed={1.5}
      rotationIntensity={0.3}
      floatIntensity={0.4}
    >
      <group 
        ref={groupRef}
        scale={hovered ? 1.05 : 1}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        {/* Top blue arcs - upper part of S */}
        <LargeArc radius={1.2} startAngle={Math.PI * 0.1} endAngle={Math.PI * 0.9} yPos={0.8} color="#06b6d4" emissiveIntensity={0.6} thickness={0.06} />
        <LargeArc radius={1.4} startAngle={Math.PI * 0.1} endAngle={Math.PI * 0.9} yPos={0.72} color="#0ea5e9" emissiveIntensity={0.5} thickness={0.055} />
        <LargeArc radius={1.6} startAngle={Math.PI * 0.1} endAngle={Math.PI * 0.9} yPos={0.65} color="#38bdf8" emissiveIntensity={0.4} thickness={0.05} />

        {/* Bottom blue arcs - lower part of S */}
        <LargeArc radius={1.2} startAngle={Math.PI * 1.1} endAngle={Math.PI * 1.9} yPos={-0.8} color="#06b6d4" emissiveIntensity={0.6} thickness={0.06} />
        <LargeArc radius={1.4} startAngle={Math.PI * 1.1} endAngle={Math.PI * 1.9} yPos={-0.72} color="#0ea5e9" emissiveIntensity={0.5} thickness={0.055} />
        <LargeArc radius={1.6} startAngle={Math.PI * 1.1} endAngle={Math.PI * 1.9} yPos={-0.65} color="#38bdf8" emissiveIntensity={0.4} thickness={0.05} />

        {/* Left side energy paths */}
        {leftPaths.map((points, i) => (
          <LargeEnergyPath key={`left-${i}`} points={points} isLeft={true} />
        ))}

        {/* Right side energy paths */}
        {rightPaths.map((points, i) => (
          <LargeEnergyPath key={`right-${i}`} points={points} isLeft={false} />
        ))}

        {/* Energy glow particles at intersections */}
        {[
          [-0.1, 0.15, 0],
          [0.1, -0.15, 0],
        ].map((pos, i) => (
          <mesh key={`glow-${i}`} position={pos as [number, number, number]}>
            <sphereGeometry args={[0.08, 16, 16]} />
            <meshStandardMaterial
              color="#0ea5e9"
              emissive="#0ea5e9"
              emissiveIntensity={0.8}
              metalness={0.9}
              roughness={0.1}
              transparent
              opacity={0.8}
            />
          </mesh>
        ))}
      </group>
    </Float>
  );
}

interface Logo3DProps {
  width?: string | number;
  height?: string | number;
  interactive?: boolean;
}

export default function Logo3D({ width = '100%', height = 300, interactive = true }: Logo3DProps) {
  return (
    <div style={{ width, height }}>
      <Canvas
        camera={{ position: [0, 0, 5], fov: 50 }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={0.3} />
        <directionalLight position={[10, 10, 5]} intensity={1} />
        <pointLight position={[-10, -10, -5]} intensity={0.5} color="#fbbf24" />
        <pointLight position={[10, 10, 5]} intensity={0.5} color="#0ea5e9" />
        
        <EnergyCore />
        
        {interactive && (
          <OrbitControls
            enableZoom={false}
            enablePan={false}
            autoRotate
            autoRotateSpeed={0.5}
            maxPolarAngle={Math.PI / 2}
            minPolarAngle={Math.PI / 2}
          />
        )}
      </Canvas>
    </div>
  );
}
