import React, { Suspense, useEffect, useState, useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Preload, Points, PointMaterial } from "@react-three/drei";
import * as random from "maath/random/dist/maath-random.esm";

import CanvasLoader from "../Loader";
import FloatingTokens from "./CryptoToken";

/* ── Galaxy stars background inside the 3D scene ── */
const GalaxyStars = () => {
  const ref = useRef();
  const [positions] = useState(() =>
    random.inSphere(new Float32Array(8000 * 3), { radius: 18 })
  );
  const colors = useMemo(() => {
    const c = new Float32Array(8000 * 3);
    for (let i = 0; i < 8000; i++) {
      const r = Math.random();
      if (r < 0.3) {
        // Purple
        c[i * 3] = 0.54; c[i * 3 + 1] = 0.36; c[i * 3 + 2] = 0.96;
      } else if (r < 0.5) {
        // Cyan
        c[i * 3] = 0.02; c[i * 3 + 1] = 0.71; c[i * 3 + 2] = 0.83;
      } else if (r < 0.6) {
        // Gold
        c[i * 3] = 0.97; c[i * 3 + 1] = 0.58; c[i * 3 + 2] = 0.1;
      } else {
        // White
        c[i * 3] = 0.8; c[i * 3 + 1] = 0.8; c[i * 3 + 2] = 0.9;
      }
    }
    return c;
  }, []);

  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.y += delta * 0.015;
      ref.current.rotation.x += delta * 0.005;
    }
  });

  return (
    <Points ref={ref} positions={positions} colors={colors} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        vertexColors
        size={0.02}
        sizeAttenuation
        depthWrite={false}
        opacity={0.7}
      />
    </Points>
  );
};

/* ── Nebula glow (large soft spheres) ── */
const NebulaGlow = () => {
  const ref = useRef();
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.z = state.clock.elapsedTime * 0.02;
    }
  });

  return (
    <group ref={ref}>
      <mesh position={[-6, 3, -10]}>
        <sphereGeometry args={[3, 16, 16]} />
        <meshBasicMaterial color="#8b5cf6" transparent opacity={0.03} />
      </mesh>
      <mesh position={[7, -2, -12]}>
        <sphereGeometry args={[4, 16, 16]} />
        <meshBasicMaterial color="#06b6d4" transparent opacity={0.025} />
      </mesh>
      <mesh position={[0, 5, -15]}>
        <sphereGeometry args={[3.5, 16, 16]} />
        <meshBasicMaterial color="#f7931a" transparent opacity={0.02} />
      </mesh>
    </group>
  );
};

const HeroCanvas = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 500px)");
    setIsMobile(mediaQuery.matches);
    const handler = (e) => setIsMobile(e.matches);
    mediaQuery.addEventListener("change", handler);
    return () => mediaQuery.removeEventListener("change", handler);
  }, []);

  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      camera={{ position: [0, 0, 20], fov: 65 }}
      gl={{ antialias: true, alpha: true }}
      style={{ background: 'transparent' }}
    >
      <Suspense fallback={<CanvasLoader />}>
        {/* Galaxy background */}
        <GalaxyStars />
        <NebulaGlow />

        {/* Main directional light */}
        <directionalLight
          position={[-15, 12, 8]}
          intensity={3}
          color="#fff5e0"
        />

        {/* Fill lighting — covers all tokens evenly */}
        <ambientLight intensity={1.5} />
        <directionalLight position={[10, 5, 10]} intensity={1} color="#ffffff" />
        <directionalLight position={[-10, -5, 10]} intensity={0.8} color="#ffffff" />
        <pointLight position={[0, 0, 8]} intensity={1} color="#ffffff" />
        <pointLight position={[-8, -4, 2]} intensity={0.6} color="#8b5cf6" />
        <pointLight position={[8, 4, 2]} intensity={0.5} color="#06b6d4" />

        <FloatingTokens />

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          enableRotate={false}
        />
      </Suspense>
      <Preload all />
    </Canvas>
  );
};

/* Keep original export name so imports don't break */
export default HeroCanvas;
