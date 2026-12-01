"use client";
/**
 * 3D car with drag-to-rotate 360° view, opening bonnet and a running engine.
 * Needs: npm i three @react-three/fiber @react-three/drei && npm i -D @types/three
 */
import { Suspense, useRef, useState } from "react";
import type { MutableRefObject } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer, OrbitControls, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { MotionValue, useAnimationFrame, useReducedMotion, useScroll, useSpring, useVelocity } from "framer-motion";

const GOLD = "#d4a84f";
const ICE = "#c9d3dd";

const Paint = () => <meshPhysicalMaterial color="#14161b" metalness={0.9} roughness={0.22} clearcoat={1} clearcoatRoughness={0.06} />;
const Gold = ({ r = 0.25 }: { r?: number }) => <meshStandardMaterial color={GOLD} metalness={1} roughness={r} />;

function Wheel({ position, side, angle }: { position: [number, number, number]; side: 1 | -1; angle: MutableRefObject<number> }) {
  const g = useRef<THREE.Group>(null);
  useFrame(() => { if (g.current) g.current.rotation.z = -angle.current * 0.12; });
  return (
    <group position={position}>
      <group ref={g}>
        <mesh rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.4, 0.4, 0.3, 40]} /><meshStandardMaterial color="#0a0a0c" roughness={0.9} /></mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.27, 0.27, 0.32, 40]} /><meshStandardMaterial color="#d6d8dc" metalness={1} roughness={0.18} /></mesh>
        {[0, 1, 2, 3, 4].map((i) => (
          <mesh key={i} position={[0, 0, side * 0.17]} rotation={[0, 0, (i * Math.PI * 2) / 5]}>
            <boxGeometry args={[0.5, 0.06, 0.03]} /><Gold />
          </mesh>
        ))}
        <mesh position={[0, 0, side * 0.18]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.06, 0.06, 0.05, 20]} /><Gold /></mesh>
      </group>
    </group>
  );
}

function Engine({ angle }: { angle: MutableRefObject<number> }) {
  const pist = useRef<(THREE.Mesh | null)[]>([]);
  const pulley = useRef<THREE.Group>(null);
  const zs = [-0.45, -0.15, 0.15, 0.45];
  const ph = [0, Math.PI, Math.PI, 0];
  useFrame(() => {
    zs.forEach((_, i) => { const m = pist.current[i]; if (m) m.position.y = 0.34 + 0.07 * Math.cos(angle.current + ph[i]); });
    if (pulley.current) pulley.current.rotation.z = angle.current;
  });
  return (
    <group position={[1.35, 0.74, 0]}>
      <mesh position={[0, 0, 0]}><boxGeometry args={[1.45, 0.04, 1.5]} /><meshStandardMaterial color="#060708" /></mesh>
      <mesh position={[0, 0.17, 0]}><boxGeometry args={[0.7, 0.3, 1.4]} /><meshStandardMaterial color="#2a2d33" metalness={0.8} roughness={0.35} /></mesh>
      {zs.map((z, i) => (
        <group key={z} position={[0, 0, z]}>
          <mesh position={[0, 0.32, 0]}><cylinderGeometry args={[0.14, 0.14, 0.05, 24]} /><meshStandardMaterial color="#07080a" /></mesh>
          <mesh ref={(m) => { pist.current[i] = m; }} position={[0, 0.34, 0]}><cylinderGeometry args={[0.1, 0.1, 0.16, 24]} /><meshStandardMaterial color="#e3e5e8" metalness={1} roughness={0.15} /></mesh>
          <mesh position={[-0.22, 0.4, 0]}><cylinderGeometry args={[0.025, 0.025, 0.14, 12]} /><Gold /></mesh>
        </group>
      ))}
      <mesh position={[-0.3, 0.5, 0]}><boxGeometry args={[0.22, 0.12, 1.3]} /><Gold r={0.35} /></mesh>
      <group ref={pulley} position={[0.2, 0.15, 0.78]}>
        <mesh><torusGeometry args={[0.14, 0.04, 12, 32]} /><Gold /></mesh>
        <mesh><boxGeometry args={[0.24, 0.03, 0.03]} /><meshStandardMaterial color="#e3e5e8" metalness={1} roughness={0.2} /></mesh>
      </group>
    </group>
  );
}

function Car({ rpm, open }: { rpm: MotionValue<number>; open: boolean }) {
  const angle = useRef(0);
  const hood = useRef<THREE.Group>(null);
  useFrame((_, dt) => {
    angle.current += dt * (3 + ((rpm.get() - 900) / 6800) * 40);
    if (hood.current) hood.current.rotation.z = THREE.MathUtils.damp(hood.current.rotation.z, open ? 0.95 : 0, 2.5, dt);
  });
  const glow = (c: string) => <meshStandardMaterial color={c} emissive={c} emissiveIntensity={2.2} toneMapped={false} />;
  return (
    <group>
      {/* body */}
      <RoundedBox args={[4.2, 0.4, 1.8]} radius={0.1} position={[0, 0.5, 0]}><Paint /></RoundedBox>
      <mesh position={[0.55, 0.92, 0]}><boxGeometry args={[0.1, 0.45, 1.7]} /><Paint /></mesh>
      {[-0.85, 0.85].map((z) => <RoundedBox key={z} args={[1.6, 0.3, 0.1]} radius={0.03} position={[1.3, 0.85, z]}><Paint /></RoundedBox>)}
      <RoundedBox args={[0.15, 0.32, 1.7]} radius={0.04} position={[2.05, 0.85, 0]}><meshStandardMaterial color="#07080a" metalness={0.6} roughness={0.4} /></RoundedBox>
      <mesh position={[2.14, 0.8, 0]}><boxGeometry args={[0.02, 0.04, 0.9]} /><Gold /></mesh>
      <RoundedBox args={[1.3, 0.3, 1.7]} radius={0.05} position={[-1.45, 0.85, 0]}><Paint /></RoundedBox>
      <RoundedBox args={[1.8, 0.5, 1.6]} radius={0.1} position={[-0.4, 1.2, 0]}><Paint /></RoundedBox>
      <RoundedBox args={[1.84, 0.3, 1.64]} radius={0.08} position={[-0.4, 1.22, 0]}><meshPhysicalMaterial color="#05090d" metalness={1} roughness={0.05} clearcoat={1} /></RoundedBox>
      <RoundedBox args={[1.5, 0.06, 1.5]} radius={0.03} position={[-0.4, 1.47, 0]}><Paint /></RoundedBox>
      {[-0.91, 0.91].map((z) => <mesh key={z} position={[0, 0.66, z]}><boxGeometry args={[3.7, 0.02, 0.01]} /><Gold /></mesh>)}
      {/* lights */}
      {[-0.6, 0.6].map((z) => <mesh key={z} position={[2.14, 0.88, z]}><boxGeometry args={[0.04, 0.09, 0.36]} />{glow("#fff4d6")}</mesh>)}
      {[-0.65, 0.65].map((z) => <mesh key={z} position={[-2.12, 0.88, z]}><boxGeometry args={[0.04, 0.08, 0.4]} />{glow("#ff2a2a")}</mesh>)}
      {/* wheels */}
      <Wheel position={[1.35, 0.4, 0.95]} side={1} angle={angle} />
      <Wheel position={[1.35, 0.4, -0.95]} side={-1} angle={angle} />
      <Wheel position={[-1.35, 0.4, 0.95]} side={1} angle={angle} />
      <Wheel position={[-1.35, 0.4, -0.95]} side={-1} angle={angle} />
      {/* engine + bonnet */}
      <Engine angle={angle} />
      <group ref={hood} position={[0.55, 1.0, 0]}>
        <RoundedBox args={[1.5, 0.06, 1.7]} radius={0.03} position={[0.75, 0.03, 0]}><Paint /></RoundedBox>
        <mesh position={[0.75, 0.065, 0]}><boxGeometry args={[1.4, 0.01, 0.12]} /><Gold /></mesh>
      </group>
      {/* turntable */}
      <mesh position={[0, -0.03, 0]}><cylinderGeometry args={[3.1, 3.1, 0.06, 96]} /><meshStandardMaterial color="#0b0c0f" metalness={0.7} roughness={0.35} /></mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0.005, 0]}><torusGeometry args={[3.1, 0.02, 8, 128]} /><meshStandardMaterial color={GOLD} emissive={GOLD} emissiveIntensity={1.4} toneMapped={false} /></mesh>
    </group>
  );
}

type V3 = [number, number, number];
const VIEWS: Record<string, { p: V3; t: V3 }> = {
  Front: { p: [5.8, 1.3, 0.01], t: [0, 0.8, 0] },
  Side: { p: [0.01, 1.3, 6], t: [0, 0.8, 0] },
  Rear: { p: [-5.8, 1.3, 0.01], t: [0, 0.8, 0] },
  Engine: { p: [3.6, 3, 1.8], t: [1.3, 0.85, 0] },
};

function Rig({ view, controls }: { view: string | null; controls: MutableRefObject<{ target: THREE.Vector3; update: () => void } | null> }) {
  const { camera } = useThree();
  useFrame(() => {
    const c = controls.current;
    if (!view || !c) return;
    camera.position.lerp(new THREE.Vector3(...VIEWS[view].p), 0.06);
    c.target.lerp(new THREE.Vector3(...VIEWS[view].t), 0.06);
    c.update();
  });
  return null;
}

export default function CarScene({ rpm, open, onOpen }: { rpm: MotionValue<number>; open: boolean; onOpen?: () => void }) {
  const calm = useReducedMotion();
  const [spin, setSpin] = useState(!calm);
  const [view, setView] = useState<string | null>(null);
  const controls = useRef<{ target: THREE.Vector3; update: () => void } | null>(null);
  // scroll speed drives engine rpm
  const { scrollY } = useScroll();
  const vel = useSpring(useVelocity(scrollY), { damping: 40, stiffness: 120 });
  useAnimationFrame(() => rpm.set(900 + Math.min(Math.abs(vel.get()) / 55, 1) * 6800));

  const chip = "rounded-full border px-3 py-1.5 text-xs backdrop-blur transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#c9d3dd]";
  return (
    <div className="relative h-full w-full cursor-grab active:cursor-grabbing" role="group" aria-label="Interactive 3D car. Drag to rotate 360 degrees.">
      <Canvas dpr={[1, 2]} camera={{ position: [5.6, 2.2, 5.2], fov: 36 }} gl={{ antialias: true, alpha: true }}>
        <Suspense fallback={null}>
          <ambientLight intensity={0.35} />
          <directionalLight position={[4, 6, 3]} intensity={1.6} color="#fff1d6" />
          <pointLight position={[-5, 3, -4]} intensity={30} color={ICE} />
          <Environment resolution={256}>
            <Lightformer form="rect" intensity={3} position={[0, 5, 0]} rotation-x={Math.PI / 2} scale={[10, 10, 1]} />
            <Lightformer form="rect" intensity={2.5} position={[-5, 1, -1]} rotation-y={Math.PI / 2} scale={[6, 2, 1]} color={GOLD} />
            <Lightformer form="rect" intensity={2} position={[5, 1, 1]} rotation-y={-Math.PI / 2} scale={[6, 2, 1]} />
          </Environment>
          <Car rpm={rpm} open={open} />
          <ContactShadows position={[0, 0.01, 0]} opacity={0.6} scale={9} blur={2.4} far={2.5} />
        </Suspense>
        <Rig view={view} controls={controls} />
        <OrbitControls
          ref={controls as never}
          enableZoom={false}
          enablePan={false}
          autoRotate={spin && !view}
          autoRotateSpeed={1.1}
          minPolarAngle={0.5}
          maxPolarAngle={1.55}
          target={[0, 0.8, 0]}
          onStart={() => setView(null)}
        />
      </Canvas>
      <p className="pointer-events-none absolute left-1/2 top-2 -translate-x-1/2 rounded-full border border-[#2a2f37] bg-[#08090b]/70 px-3 py-1 text-[11px] text-[#a8a59b] backdrop-blur">
        Drag to spin 360°
      </p>
      <div className="absolute inset-x-0 bottom-1 flex flex-wrap justify-center gap-2 px-2">
        {Object.keys(VIEWS).map((k) => (
          <button key={k} onClick={() => { setView(k); setSpin(false); if (k === "Engine") onOpen?.(); }}
            className={`${chip} ${view === k ? "border-[#d4a84f] bg-[#d4a84f] text-black" : "border-[#2a2f37] bg-[#08090b]/70 text-[#e9e4d8] hover:border-[#d4a84f]"}`}>{k}</button>
        ))}
        <button onClick={() => { setView(null); setSpin(!spin); }} aria-pressed={spin}
          className={`${chip} ${spin ? "border-[#c9d3dd] text-[#c9d3dd]" : "border-[#2a2f37] text-[#e9e4d8]"} bg-[#08090b]/70`}>
          {spin ? "Pause 360°" : "Auto 360°"}
        </button>
      </div>
    </div>
  );
}
