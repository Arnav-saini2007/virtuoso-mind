"use client";

import { useEffect, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial } from "@react-three/drei";
import { MathUtils } from "three";
import type { Group, Mesh } from "three";

function Scene() {
  const group = useRef<Group>(null);
  const ring = useRef<Mesh>(null);
  const scrollY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      scrollY.current = window.scrollY;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;

    const scroll = scrollY.current;
    // Mouse position + scroll position drive the rotation, smoothed with damp.
    g.rotation.y = MathUtils.damp(
      g.rotation.y,
      state.pointer.x * 0.5 + scroll * 0.004,
      3,
      delta
    );
    g.rotation.x = MathUtils.damp(
      g.rotation.x,
      -state.pointer.y * 0.3 + scroll * 0.002,
      3,
      delta
    );
    g.position.y = MathUtils.damp(g.position.y, scroll * 0.0015, 3, delta);

    if (ring.current) ring.current.rotation.x += delta * 0.25;
  });

  return (
    <group ref={group}>
      <Float speed={2} rotationIntensity={0.4} floatIntensity={1}>
        <mesh>
          <sphereGeometry args={[1.2, 64, 64]} />
          <MeshDistortMaterial
            color="#7c6cff"
            distort={0.4}
            speed={2}
            roughness={0.15}
            metalness={0.5}
          />
        </mesh>
      </Float>

      <mesh ref={ring} rotation={[Math.PI / 2.4, 0, 0]}>
        <torusGeometry args={[2, 0.03, 16, 128]} />
        <meshStandardMaterial
          color="#60a5fa"
          emissive="#3b82f6"
          emissiveIntensity={0.8}
        />
      </mesh>

      <Float speed={3} floatIntensity={1.5}>
        <mesh position={[2.1, 1, 0]}>
          <icosahedronGeometry args={[0.25, 0]} />
          <meshStandardMaterial color="#a78bfa" wireframe />
        </mesh>
      </Float>

      <Float speed={2.5} floatIntensity={1.5}>
        <mesh position={[-2, -1, 0.5]}>
          <octahedronGeometry args={[0.2, 0]} />
          <meshStandardMaterial color="#60a5fa" wireframe />
        </mesh>
      </Float>

      <Float speed={2} floatIntensity={2}>
        <mesh position={[-1.6, 1.5, -0.5]}>
          <icosahedronGeometry args={[0.15, 0]} />
          <meshStandardMaterial color="#f0abfc" wireframe />
        </mesh>
      </Float>
    </group>
  );
}

export default function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 45 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true }}
      style={{ touchAction: "pan-y" }}
    >
      <ambientLight intensity={0.6} />
      <directionalLight position={[3, 3, 5]} intensity={2} />
      <pointLight position={[-4, -2, 2]} intensity={30} color="#3b82f6" />
      <Scene />
    </Canvas>
  );
}