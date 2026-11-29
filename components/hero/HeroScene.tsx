"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

const LIME = new THREE.Color("#b8ff45");

// Points on a thick spherical shell, built once at module load
const PARTICLES = (() => {
  const count = 450;
  const arr = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const r = 3 + Math.random() * 3.5;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
    arr[i * 3 + 2] = r * Math.cos(phi);
  }
  return arr;
})();

function Particles() {
  const ref = useRef<THREE.Points>(null);
  const positions = PARTICLES;

  useFrame((_, dt) => {
    if (ref.current) ref.current.rotation.y += dt * 0.025;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color={LIME}
        size={0.022}
        sizeAttenuation
        transparent
        opacity={0.75}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function Sculpture() {
  const group = useRef<THREE.Group>(null);
  const core = useRef<THREE.Mesh>(null);
  const cage = useRef<THREE.LineSegments>(null);
  const ring = useRef<THREE.Group>(null);
  const satellite = useRef<THREE.Mesh>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const { viewport } = useThree();

  const cageGeo = useMemo(() => new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(2.05, 1)), []);
  const coreGeo = useMemo(() => new THREE.IcosahedronGeometry(1.3, 0), []);
  const innerGeo = useMemo(() => new THREE.OctahedronGeometry(0.55, 0), []);

  useEffect(() => {
    const move = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime;
    const scroll = Math.min(1, window.scrollY / window.innerHeight);
    const g = group.current;
    if (g) {
      // mouse-follow tilt
      g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, pointer.current.y * 0.35 + scroll * 0.9, 0.05);
      g.rotation.y = THREE.MathUtils.lerp(g.rotation.y, pointer.current.x * 0.5, 0.05);
      // scroll: drift up and shrink
      g.position.y = THREE.MathUtils.lerp(g.position.y, scroll * 1.6 + Math.sin(t * 0.8) * 0.08, 0.08);
      const s = THREE.MathUtils.lerp(g.scale.x, 1 - scroll * 0.25, 0.08);
      g.scale.setScalar(s);
    }
    if (core.current) {
      core.current.rotation.x += dt * 0.18;
      core.current.rotation.y += dt * 0.24;
    }
    if (cage.current) {
      cage.current.rotation.y -= dt * 0.08;
      cage.current.rotation.z += dt * 0.04;
    }
    if (ring.current) ring.current.rotation.z += dt * 0.15;
    if (satellite.current) {
      satellite.current.position.set(Math.cos(t * 0.6) * 2.75, Math.sin(t * 0.6) * 2.75, 0);
    }
  });

  // keep the sculpture comfortably inside narrow canvases
  const fit = Math.min(1, viewport.width / 6.2);

  return (
    <group scale={fit}>
      <group ref={group}>
        <mesh ref={core} geometry={coreGeo}>
          <meshStandardMaterial
            color="#59634f"
            emissive="#121a08"
            metalness={0.85}
            roughness={0.28}
            flatShading
          />
          <mesh geometry={innerGeo}>
            <meshBasicMaterial color={LIME} wireframe transparent opacity={0.9} />
          </mesh>
        </mesh>

        <lineSegments ref={cage} geometry={cageGeo}>
          <lineBasicMaterial color={LIME} transparent opacity={0.32} />
        </lineSegments>

        <group ref={ring} rotation={[1.15, 0.2, 0]}>
          <mesh>
            <torusGeometry args={[2.75, 0.006, 6, 120]} />
            <meshBasicMaterial color="#f1f2ec" transparent opacity={0.25} />
          </mesh>
          <mesh ref={satellite}>
            <sphereGeometry args={[0.07, 16, 16]} />
            <meshBasicMaterial color={LIME} />
          </mesh>
        </group>
      </group>
      <Particles />
    </group>
  );
}

export default function HeroScene() {
  const wrap = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);

  // stop rendering when the hero is off screen
  useEffect(() => {
    if (!wrap.current) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0 });
    io.observe(wrap.current);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={wrap} className="absolute inset-0">
      <Canvas
        frameloop={visible ? "always" : "never"}
        dpr={[1, 1.35]}
        performance={{ min: 0.6 }}
        camera={{ position: [0, 0, 7.2], fov: 40 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        aria-hidden
      >
        <ambientLight intensity={0.25} />
        <pointLight position={[4, 3, 4]} intensity={60} color="#b8ff45" />
        <pointLight position={[-5, -2, 3]} intensity={40} color="#f1f2ec" />
        <directionalLight position={[0, 5, -5]} intensity={2.2} color="#9fb3ff" />
        <Sculpture />
      </Canvas>
    </div>
  );
}
