import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Float } from "@react-three/drei";
import * as THREE from "three";

/**
 * HERO 3D — "site twin" point cloud.
 * ---------------------------------------------------------------------------
 * A stylized digital-twin of a construction site: ~22k scan points over a
 * displaced terrain, abstract building volumes, a blueprint grid floor.
 * Deliberately abstract (no fake product renders) and on-brand: the "ink +
 * clay + brass" palette, dusk site mood.
 *
 * Performance: this file is lazy-loaded (code-split from the main bundle),
 * DPR is capped at 1.6, and the render loop pauses when the panel scrolls
 * out of view (see Hero.tsx `active` prop). Reduced-motion users get a
 * static poster instead — the canvas never mounts.
 */

const SCAN_POINTS = 22_000;
const FIELD = 11; // half-extent of the terrain

/** Cheap layered value noise — abstract terrain, not geophysical. */
function terrainNoise(x: number, z: number): number {
  return (
    Math.sin(x * 1.7) * Math.cos(z * 1.35) * 0.55 +
    Math.sin((x + z) * 0.85 + 1.3) * 0.35 +
    Math.sin(x * 3.1 + z * 2.2) * 0.12
  );
}

const palette = {
  bone: new THREE.Color("#ded6c4"),
  brass: new THREE.Color("#d3b183"),
  clay: new THREE.Color("#ee8a5a"),
  ink: new THREE.Color("#554f42"),
};

function buildPointCloud() {
  const positions = new Float32Array(SCAN_POINTS * 3);
  const colors = new Float32Array(SCAN_POINTS * 3);
  const tmp = new THREE.Color();

  for (let i = 0; i < SCAN_POINTS; i++) {
    const x = (Math.random() * 2 - 1) * FIELD;
    const z = (Math.random() * 2 - 1) * FIELD;
    const n = terrainNoise(x, z);
    const y = n * 1.35;

    positions[i * 3] = x;
    positions[i * 3 + 1] = y;
    positions[i * 3 + 2] = z;

    // elevation → palette lerp: ink → bone → brass → clay
    const t = THREE.MathUtils.clamp((n + 1.1) / 2.2, 0, 1);
    if (t < 0.55) {
      tmp.copy(palette.ink).lerp(palette.bone, t / 0.55);
    } else {
      tmp.copy(palette.bone).lerp(palette.clay, (t - 0.55) / 0.45);
    }
    colors[i * 3] = tmp.r;
    colors[i * 3 + 1] = tmp.g;
    colors[i * 3 + 2] = tmp.b;
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  return geometry;
}

/** Abstract "under construction" volumes sitting on the terrain. */
function SiteVolumes() {
  const volumes = useMemo(
    () =>
      [
        { pos: [-2.6, 0, -1.2], size: [1.7, 2.4, 1.7], color: "#efeae0" },
        { pos: [-1.4, 0, 0.4], size: [1.2, 1.5, 1.2], color: "#ee8a5a" },
        { pos: [0.2, 0, -2.0], size: [2.2, 3.4, 2.2], color: "#ded6c4" },
        { pos: [1.9, 0, 1.5], size: [1.4, 1.1, 1.4], color: "#d3b183" },
        { pos: [3.1, 0, -0.6], size: [1.0, 0.8, 1.0], color: "#8a8271" },
      ] as const,
    [],
  );

  return (
    <group>
      {volumes.map((v, i) => (
        <mesh key={i} position={[v.pos[0], v.size[1] / 2 + terrainNoise(v.pos[0], v.pos[2]) * 1.35, v.pos[2]]}>
          <boxGeometry args={v.size} />
          <meshBasicMaterial color={v.color} />
        </mesh>
      ))}
      {/* ghost wireframe volume — the "next tower" */}
      <mesh position={[0.6, 2.6, -0.4]} rotation={[0, 0.5, 0]}>
        <boxGeometry args={[3.2, 5.2, 3.2]} />
        <meshBasicMaterial color="#be9352" wireframe transparent opacity={0.28} />
      </mesh>
    </group>
  );
}

function Scene({ scrollRef }: { scrollRef: { current: number } }) {
  const group = useRef<THREE.Group>(null);
  const points = useMemo(buildPointCloud, []);
  const grid = useMemo(() => {
    const g = new THREE.GridHelper(30, 30, 0x8a8271, 0x2c2820);
    (g.material as THREE.Material).transparent = true;
    (g.material as THREE.Material).opacity = 0.28;
    return g;
  }, []);

  useFrame((state) => {
    if (!group.current) return;
    // Scroll-reactive choreography: tilt + rotate as the user scrolls away.
    const p = scrollRef.current;
    group.current.rotation.y = p * 1.1 + state.clock.elapsedTime * 0.045;
    group.current.rotation.x = p * 0.12;
    group.current.position.y = -p * 0.35;
  });

  return (
    <>
      <ambientLight intensity={0.55} />
      <directionalLight position={[6, 9, 4]} intensity={1.4} color="#ffe4c4" />
      <directionalLight position={[-6, 4, -6]} intensity={0.35} color="#8fb0c8" />

      <Float speed={1.1} rotationIntensity={0.12} floatIntensity={0.45}>
        <group ref={group}>
          <points geometry={points}>
            <pointsMaterial
              size={0.055}
              vertexColors
              sizeAttenuation
              transparent
              opacity={0.95}
              depthWrite={false}
            />
          </points>
          <SiteVolumes />
        </group>
      </Float>

      <primitive object={grid} position={[0, -1.35, 0]} />
      <ContactShadows position={[0, -1.32, 0]} opacity={0.55} scale={22} blur={2.6} far={3.4} color="#12100d" />
    </>
  );
}

export default function HeroCanvas({ scrollRef, active }: { scrollRef: { current: number }; active: boolean }) {
  return (
    <Canvas
      dpr={[1, 1.6]}
      camera={{ position: [0, 3.1, 10.6], fov: 40 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      frameloop={active ? "always" : "never"}
      aria-label="Live digital twin of a construction site — point cloud terrain with building volumes"
      role="img"
    >
      <Scene scrollRef={scrollRef} />
    </Canvas>
  );
}
