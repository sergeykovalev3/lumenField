"use client";

import { Canvas } from "@react-three/fiber";
import { useSyncExternalStore } from "react";

import { PlasmaField } from "./PlasmaField";

const COMPACT_MQ = "(max-width: 767px)";
const COMPACT_MQ_DEBOUNCE_MS = 140;

function useCompactHeroGl() {
  return useSyncExternalStore(
    (onStoreChange) => {
      const mq = window.matchMedia(COMPACT_MQ);
      let timeoutId = 0;
      const queue = () => {
        window.clearTimeout(timeoutId);
        timeoutId = window.setTimeout(onStoreChange, COMPACT_MQ_DEBOUNCE_MS);
      };
      mq.addEventListener("change", queue);
      return () => {
        mq.removeEventListener("change", queue);
        window.clearTimeout(timeoutId);
      };
    },
    () => window.matchMedia(COMPACT_MQ).matches,
    () => false,
  );
}

export default function HeroCanvas() {
  const compact = useCompactHeroGl();

  return (
    <Canvas
      frameloop="always"
      camera={{ position: [0, 0, 9.2], near: 0.1, far: 52, fov: 34 }}
      dpr={compact ? 1 : [1, 1.75]}
      gl={{
        alpha: true,
        antialias: false,
        powerPreference: "high-performance",
        stencil: false,
        depth: true,
      }}
      style={{ width: "100%", height: "100%", display: "block" }}
    >
      {!compact ? (
        <>
          <ambientLight intensity={0.42} color="#8899cc" />
          <directionalLight color="#5eefff" position={[5.5, 3.2, 6.5]} intensity={1.35} />
          <directionalLight color="#a991ff" position={[-6.5, -2.5, -4]} intensity={0.92} />
          <pointLight color="#6c4dfc" position={[1.8, 0.8, 2.8]} intensity={0.48} distance={13} decay={2} />
        </>
      ) : null}
      <PlasmaField key={compact ? "hero-gl" : "hero-gl-full"} compact={compact} />
    </Canvas>
  );
}
