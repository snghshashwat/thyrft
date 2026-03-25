"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import { useEffect, useRef } from "react";
import * as THREE from "three";

function FloatingSculpture() {
  const meshRef = useRef<THREE.Mesh>(null);
  const scrollProgress = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const max = Math.max(1, document.body.scrollHeight - window.innerHeight);
      scrollProgress.current = Math.min(1, Math.max(0, window.scrollY / max));
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useFrame(() => {
    if (!meshRef.current) return;
    const targetX = scrollProgress.current * Math.PI * 1.2;
    const targetY = scrollProgress.current * Math.PI * 1.8;
    meshRef.current.rotation.x = THREE.MathUtils.lerp(
      meshRef.current.rotation.x,
      targetX,
      0.14,
    );
    meshRef.current.rotation.y = THREE.MathUtils.lerp(
      meshRef.current.rotation.y,
      targetY,
      0.14,
    );
  });

  return (
    <Float speed={0.9} floatIntensity={0.55} rotationIntensity={0.3}>
      <mesh ref={meshRef}>
        <torusKnotGeometry args={[1.08, 0.32, 180, 32]} />
        <meshStandardMaterial
          color="#d9c9b3"
          metalness={0.35}
          roughness={0.15}
          envMapIntensity={0.8}
        />
      </mesh>
    </Float>
  );
}

export function HeroThreeCanvas() {
  return (
    <div className="relative h-56 w-full overflow-hidden rounded-[1.5rem] bg-[radial-gradient(circle_at_30%_20%,#fff7ec,transparent_45%),linear-gradient(to_bottom,#f4ece1,#efe5d9)]">
      <Canvas camera={{ position: [0, 0, 4.2], fov: 45 }}>
        <ambientLight intensity={0.85} />
        <directionalLight position={[3, 4, 2]} intensity={1.6} />
        <pointLight position={[-2, -3, 2]} intensity={0.65} color="#fef2d8" />
        <FloatingSculpture />
      </Canvas>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#f7f3ed] to-transparent" />
    </div>
  );
}
