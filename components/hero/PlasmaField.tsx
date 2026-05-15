"use client";

import { Edges } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import type { Group } from "three";
import * as THREE from "three";

const LF = {
  bgDeep: "#05060f",
  hull: "#141d38",
  cyan: "#5eefff",
  violet: "#a991ff",
  violetDeep: "#6c4dfc",
} as const;

const SAT_ORBIT = 2.22;
const SAT_HEIGHT = [0.14, -0.1, 0.2, -0.16];

const _hullCol = new THREE.Color(LF.hull);
const _vDeepCol = new THREE.Color(LF.violetDeep);
const _cyanCol = new THREE.Color(LF.cyan);
const _violetCol = new THREE.Color(LF.violet);
const _coreCol = new THREE.Color("#090d18");

export type PlasmaFieldProps = {
  compact?: boolean;
};

export function PlasmaField({ compact = false }: PlasmaFieldProps) {
  const root = useRef<Group>(null);
  const crystalPivot = useRef<Group>(null);
  const orbitRing = useRef<Group>(null);
  const haloMat = useRef<THREE.MeshStandardMaterial>(null);
  const hullMat = useRef<THREE.MeshStandardMaterial>(null);
  const coreMat = useRef<THREE.MeshStandardMaterial>(null);
  const hullBasic = useRef<THREE.MeshBasicMaterial>(null);
  const coreBasic = useRef<THREE.MeshBasicMaterial>(null);
  const hullEdgeMat = useRef<THREE.LineBasicMaterial>(null);
  const coreEdgeMat = useRef<THREE.LineBasicMaterial>(null);
  const smooth = useRef({ x: 0, y: 0 });
  const innerSmooth = useRef({ x: 0, y: 0 });
  const pulse = useRef(0);

  const satAngles = useMemo(() => [0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2], []);

  const compactHullGeo = useMemo(() => new THREE.OctahedronGeometry(1.86, 0), []);
  const compactHullEdgeGeo = useMemo(
    () => new THREE.EdgesGeometry(compactHullGeo, 24),
    [compactHullGeo],
  );
  const compactCoreGeo = useMemo(() => new THREE.IcosahedronGeometry(0.9, 0), []);
  const compactCoreEdgeGeo = useMemo(
    () => new THREE.EdgesGeometry(compactCoreGeo, 18),
    [compactCoreGeo],
  );

  useFrame(({ clock, pointer }, delta) => {
    const t = clock.elapsedTime;
    const dt = Math.min(delta, compact ? 0.064 : 0.052);

    if (compact) {
      smooth.current.x = THREE.MathUtils.damp(smooth.current.x, pointer.x, 2.4, dt);
      smooth.current.y = THREE.MathUtils.damp(smooth.current.y, pointer.y, 2.4, dt);
      const sx = smooth.current.x;
      const sy = smooth.current.y;

      const r = root.current;
      if (r) {
        r.rotation.y = t * 0.042 + sx * 0.16;
        r.rotation.x = -sy * 0.12;
        r.rotation.z = Math.sin(t * 0.14) * 0.02;
      }
      const c = crystalPivot.current;
      if (c) {
        c.rotation.y = t * 0.2;
        c.rotation.x = sx * 0.06;
      }

      if (hullBasic.current) {
        const k = 0.38 + Math.sin(t * 0.48) * 0.1;
        hullBasic.current.color.copy(_hullCol).lerp(_vDeepCol, k * 0.32);
      }
      if (coreBasic.current) {
        const g = 0.55 + Math.sin(t * 0.62) * 0.14;
        coreBasic.current.color.copy(_coreCol).lerp(_cyanCol, g * 0.42);
      }
      if (hullEdgeMat.current) {
        hullEdgeMat.current.opacity =
          0.36 + Math.sin(t * 0.52) * 0.09 + Math.abs(sx) * 0.12;
      }
      if (coreEdgeMat.current) {
        coreEdgeMat.current.opacity = 0.28 + Math.sin(t * 0.66) * 0.08;
      }
      return;
    }

    smooth.current.x = THREE.MathUtils.damp(smooth.current.x, pointer.x, 4.2, dt);
    smooth.current.y = THREE.MathUtils.damp(smooth.current.y, pointer.y, 4.2, dt);
    innerSmooth.current.x = THREE.MathUtils.damp(
      innerSmooth.current.x,
      pointer.x,
      1.55,
      dt,
    );
    innerSmooth.current.y = THREE.MathUtils.damp(
      innerSmooth.current.y,
      pointer.y,
      1.55,
      dt,
    );
    const sx = smooth.current.x;
    const sy = smooth.current.y;
    const ix = innerSmooth.current.x;
    const iy = innerSmooth.current.y;

    pulse.current = THREE.MathUtils.damp(pulse.current, Math.hypot(sx, sy), 3.8, dt);

    const idleY = t * 0.07;
    const idleX = Math.sin(t * 0.38) * 0.085;
    const idleZ = Math.sin(t * 0.22) * 0.042;

    const r = root.current;
    if (r) {
      r.rotation.y = idleY + sx * 0.38;
      r.rotation.x = idleX - sy * 0.32;
      r.rotation.z = idleZ;
      r.position.x = sx * 0.07;
      r.position.y = Math.sin(t * 0.48) * 0.08 - sy * 0.06;
    }

    const c = crystalPivot.current;
    if (c) {
      c.rotation.y =
        t * 0.5 + Math.sin(t * 0.41) * 0.1 + ix * 0.11 + sx * 0.06;
      c.rotation.x =
        Math.cos(t * 0.35) * 0.09 - iy * 0.14 + Math.sin(t * 0.62) * 0.04;
      c.rotation.z = Math.sin(t * 0.24) * 0.08 + t * 0.06;
    }

    const o = orbitRing.current;
    if (o) {
      o.rotation.y = -t * 0.36 - sx * 0.1;
      o.rotation.x = Math.sin(t * 0.32) * 0.11 - sy * 0.09;
      o.rotation.z = t * 0.21 + Math.cos(t * 0.4) * 0.065;
    }

    const breathe = 0.52 + Math.sin(t * 0.88) * 0.12 + pulse.current * 0.28;
    if (hullMat.current) {
      hullMat.current.emissiveIntensity = THREE.MathUtils.lerp(
        hullMat.current.emissiveIntensity,
        breathe,
        0.1,
      );
    }
    if (haloMat.current) {
      haloMat.current.emissiveIntensity =
        0.18 +
        Math.sin(t * 1.12) * 0.06 +
        pulse.current * 0.22 +
        Math.abs(sx) * 0.08;
    }
    if (coreMat.current) {
      const coreGlow =
        0.68 + Math.sin(t * 1.02) * 0.13 + pulse.current * 0.38;
      coreMat.current.emissiveIntensity = THREE.MathUtils.lerp(
        coreMat.current.emissiveIntensity,
        coreGlow,
        0.11,
      );
    }
  });

  if (compact) {
    return (
      <group ref={root}>
        <group ref={crystalPivot}>
          <mesh geometry={compactHullGeo}>
            <meshBasicMaterial ref={hullBasic} color={LF.hull} />
          </mesh>
          <lineSegments geometry={compactHullEdgeGeo} renderOrder={1}>
            <lineBasicMaterial
              ref={hullEdgeMat}
              color={LF.cyan}
              transparent
              opacity={0.4}
              toneMapped={false}
              depthTest
              depthWrite={false}
            />
          </lineSegments>
          <group scale={0.46}>
            <mesh geometry={compactCoreGeo}>
              <meshBasicMaterial ref={coreBasic} color="#090d18" />
            </mesh>
            <lineSegments geometry={compactCoreEdgeGeo} renderOrder={2}>
              <lineBasicMaterial
                ref={coreEdgeMat}
                color={LF.violet}
                transparent
                opacity={0.32}
                toneMapped={false}
                depthTest
                depthWrite={false}
              />
            </lineSegments>
          </group>
        </group>
      </group>
    );
  }

  return (
    <group ref={root}>
      <group ref={crystalPivot}>
        <mesh>
          <octahedronGeometry args={[1.86, 0]} />
          <meshStandardMaterial
            ref={hullMat}
            flatShading
            metalness={0.78}
            roughness={0.38}
            color="#141d38"
            emissive={_vDeepCol}
            emissiveIntensity={0.34}
          />
          <Edges
            color={LF.cyan}
            opacity={0.42}
            transparent
            threshold={22}
            scale={1.008}
          />
        </mesh>
        <mesh rotation={[Math.PI / 2 + 0.12, 0.52, 0.08]}>
          <torusGeometry args={[1.74, 0.015, 6, 28]} />
          <meshStandardMaterial
            ref={haloMat}
            metalness={0.95}
            roughness={0.16}
            color={LF.bgDeep}
            emissive={_cyanCol}
            emissiveIntensity={0.2}
          />
        </mesh>
        <mesh scale={0.46}>
          <icosahedronGeometry args={[0.9, 0]} />
          <meshStandardMaterial
            ref={coreMat}
            flatShading
            metalness={0.58}
            roughness={0.42}
            color="#090d18"
            emissive={_cyanCol}
            emissiveIntensity={0.74}
          />
          <Edges
            color={LF.violet}
            opacity={0.38}
            transparent
            threshold={18}
            scale={1.012}
          />
        </mesh>
        <group ref={orbitRing}>
          {satAngles.map((angle, i) => {
            const useViolet = i % 2 === 1;
            return (
              <mesh
                key={angle}
                position={[
                  Math.cos(angle) * SAT_ORBIT,
                  SAT_HEIGHT[i],
                  Math.sin(angle) * SAT_ORBIT,
                ]}
              >
                <tetrahedronGeometry args={[0.18, 0]} />
                <meshStandardMaterial
                  flatShading
                  metalness={0.72}
                  roughness={0.34}
                  color="#15182c"
                  emissive={useViolet ? _violetCol : _cyanCol}
                  emissiveIntensity={useViolet ? 0.58 : 0.48}
                />
              </mesh>
            );
          })}
        </group>
      </group>
    </group>
  );
}
