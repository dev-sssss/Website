import { Canvas, useFrame } from "@react-three/fiber";
import { MeshDistortMaterial, Float, Environment } from "@react-three/drei";
import { Suspense, useRef } from "react";
import type { Mesh } from "three";

function Blob({ color, position, speed, distort, scale }: { color: string; position: [number, number, number]; speed: number; distort: number; scale: number }) {
  const ref = useRef<Mesh>(null);
  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.getElapsedTime();
    ref.current.rotation.x = t * 0.15;
    ref.current.rotation.y = t * 0.2;
    const mx = state.pointer.x;
    const my = state.pointer.y;
    ref.current.position.x = position[0] + mx * 0.4;
    ref.current.position.y = position[1] + my * 0.3;
  });
  return (
    <Float speed={speed} rotationIntensity={0.4} floatIntensity={1.2}>
      <mesh ref={ref} position={position} scale={scale}>
        <icosahedronGeometry args={[1, 64]} />
        <MeshDistortMaterial
          color={color}
          distort={distort}
          speed={2}
          roughness={0.15}
          metalness={0.6}
          emissive={color}
          emissiveIntensity={0.25}
        />
      </mesh>
    </Float>
  );
}

export function BlobHero() {
  return (
    <div className="absolute inset-0 -z-0">
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 5], fov: 45 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.5} />
          <directionalLight position={[5, 5, 5]} intensity={1.2} />
          <pointLight position={[-5, -3, 2]} intensity={2} color="#1E88E5" />
          <pointLight position={[4, 3, -2]} intensity={2} color="#E0A815" />
          <Blob color="#1E88E5" position={[-0.6, 0.2, 0]} speed={1.1} distort={0.55} scale={2.1} />
          <Blob color="#E0A815" position={[1.4, -0.4, -1]} speed={1.4} distort={0.45} scale={1.2} />
          <Environment preset="city" />
        </Suspense>
      </Canvas>
    </div>
  );
}
