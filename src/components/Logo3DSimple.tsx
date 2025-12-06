import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// Component for a single arc
function Arc({ radius, startAngle, endAngle, yPos, color, emissiveIntensity }: {
  radius: number;
  startAngle: number;
  endAngle: number;
  yPos: number;
  color: string;
  emissiveIntensity: number;
}) {
  const geometry = useMemo(() => {
    const curve = new THREE.EllipseCurve(0, 0, radius, radius, startAngle, endAngle, false, 0);
    const points = curve.getPoints(50);
    const path = new THREE.CatmullRomCurve3(points.map(p => new THREE.Vector3(p.x, yPos, p.y)));
    return new THREE.TubeGeometry(path, 64, 0.04, 8, false);
  }, [radius, startAngle, endAngle, yPos]);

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

// Component for energy flow path with arrow
function EnergyPath({ points, isLeft }: { points: THREE.Vector3[]; isLeft: boolean }) {
  const geometry = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3(points);
    return new THREE.TubeGeometry(curve, 32, 0.035, 8, false);
  }, [points]);

  const arrowPosition = isLeft ? points[0] : points[points.length - 1];
  const arrowRotation = isLeft ? -Math.PI / 2 : Math.PI / 2;

  return (
    <group>
      <mesh geometry={geometry}>
        <meshStandardMaterial
          color="#9ca3af"
          emissive="#6b7280"
          emissiveIntensity={0.2}
          metalness={0.7}
          roughness={0.3}
        />
      </mesh>
      <mesh position={arrowPosition} rotation={[0, 0, arrowRotation]}>
        <coneGeometry args={[0.06, 0.12, 8]} />
        <meshStandardMaterial
          color="#9ca3af"
          emissive="#6b7280"
          emissiveIntensity={0.2}
          metalness={0.7}
          roughness={0.3}
        />
      </mesh>
    </group>
  );
}

function RotatingLogo() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.getElapsedTime() * 0.4;
    }
  });

  const leftPaths = useMemo(() => {
    return [0, 1, 2, 3].map((i) => {
      const yOffset = 0.3 - i * 0.2;
      const startX = -1.2;
      const endX = 0;
      return [
        new THREE.Vector3(startX, yOffset, 0),
        new THREE.Vector3(startX + 0.3, yOffset, -0.1),
        new THREE.Vector3(endX - 0.1, yOffset - 0.15, 0),
        new THREE.Vector3(endX, yOffset - 0.2, 0),
      ];
    });
  }, []);

  const rightPaths = useMemo(() => {
    return [0, 1, 2, 3].map((i) => {
      const yOffset = -0.3 + i * 0.2;
      const startX = 0;
      const endX = 1.2;
      return [
        new THREE.Vector3(startX, yOffset + 0.2, 0),
        new THREE.Vector3(startX + 0.1, yOffset + 0.15, 0),
        new THREE.Vector3(endX - 0.3, yOffset, -0.1),
        new THREE.Vector3(endX, yOffset, 0),
      ];
    });
  }, []);

  return (
    <group ref={groupRef}>
      {/* Top blue arcs - upper part of S */}
      <Arc radius={0.8} startAngle={Math.PI * 0.1} endAngle={Math.PI * 0.9} yPos={0.6} color="#06b6d4" emissiveIntensity={0.5} />
      <Arc radius={0.95} startAngle={Math.PI * 0.1} endAngle={Math.PI * 0.9} yPos={0.55} color="#0ea5e9" emissiveIntensity={0.4} />
      <Arc radius={1.1} startAngle={Math.PI * 0.1} endAngle={Math.PI * 0.9} yPos={0.5} color="#38bdf8" emissiveIntensity={0.3} />

      {/* Bottom blue arcs - lower part of S */}
      <Arc radius={0.8} startAngle={Math.PI * 1.1} endAngle={Math.PI * 1.9} yPos={-0.6} color="#06b6d4" emissiveIntensity={0.5} />
      <Arc radius={0.95} startAngle={Math.PI * 1.1} endAngle={Math.PI * 1.9} yPos={-0.55} color="#0ea5e9" emissiveIntensity={0.4} />
      <Arc radius={1.1} startAngle={Math.PI * 1.1} endAngle={Math.PI * 1.9} yPos={-0.5} color="#38bdf8" emissiveIntensity={0.3} />

      {/* Left side energy paths */}
      {leftPaths.map((points, i) => (
        <EnergyPath key={`left-${i}`} points={points} isLeft={true} />
      ))}

      {/* Right side energy paths */}
      {rightPaths.map((points, i) => (
        <EnergyPath key={`right-${i}`} points={points} isLeft={false} />
      ))}
    </group>
  );
}

interface Logo3DSimpleProps {
  size?: number;
}

export default function Logo3DSimple({ size = 120 }: Logo3DSimpleProps) {
  return (
    <div style={{ width: size, height: size }}>
      <Canvas
        camera={{ position: [0, 0, 4], fov: 50 }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={0.4} />
        <directionalLight position={[5, 5, 5]} intensity={1} />
        <pointLight position={[-5, -5, -5]} intensity={0.3} color="#fbbf24" />
        <pointLight position={[5, 5, 5]} intensity={0.3} color="#0ea5e9" />
        
        <RotatingLogo />
      </Canvas>
    </div>
  );
}
