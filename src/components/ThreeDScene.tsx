"use client";

import { Suspense, useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Center,
  ContactShadows,
  Environment,
  Float,
  Lightformer,
  OrbitControls,
  useGLTF,
} from "@react-three/drei";
import * as THREE from "three";

export type LightingMood = "morning" | "evening";
export type CulinaryStudy = "espresso-croissant" | "porcelain-service" | "artisan-pizza";

interface ThreeDSceneProps {
  mood: LightingMood;
  study: CulinaryStudy;
  autoRotate: boolean;
  scrollOffset: number;
  pointer: { x: number; y: number };
}

const COFFEE_BEAN_POSITIONS: Array<{
  pos: [number, number, number];
  rot: [number, number, number];
  scale: number;
  speed: number;
}> = [
  { pos: [-1.18, 0.56, 0.34], rot: [0.4, 0.8, 0.2], scale: 0.088, speed: 1.05 },
  { pos: [1.22, 0.64, -0.24], rot: [-0.3, 0.2, 0.9], scale: 0.092, speed: 0.92 },
  { pos: [-0.88, 0.92, -0.58], rot: [0.8, -0.5, 0.3], scale: 0.075, speed: 1.18 },
  { pos: [0.96, 0.36, 0.66], rot: [0.2, 1.1, -0.4], scale: 0.082, speed: 1.0 },
  { pos: [0.16, 1.06, -0.72], rot: [-0.6, 0.3, 0.7], scale: 0.072, speed: 0.85 },
  { pos: [-0.46, 0.32, 0.94], rot: [0.5, -0.7, 0.1], scale: 0.076, speed: 1.12 },
];

/**
 * Generates an organic high-detail procedural latte rosetta texture in memory
 * with zero external asset dependency.
 */
function createLatteArtTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    // Rich golden-brown espresso crema base
    const grad = ctx.createRadialGradient(256, 256, 20, 256, 256, 256);
    grad.addColorStop(0, "#B8743E");
    grad.addColorStop(0.55, "#8E4B23");
    grad.addColorStop(0.88, "#5D2D14");
    grad.addColorStop(1, "#3A1B0C");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 512);

    // Subtle micro-foam rosetta leaves in warm ivory
    ctx.save();
    ctx.translate(256, 256);

    const drawLeaf = (yOffset: number, rx: number, ry: number, alpha: number) => {
      ctx.fillStyle = `rgba(246, 237, 224, ${alpha})`;
      ctx.beginPath();
      ctx.ellipse(-rx * 0.55, yOffset, rx, ry, -0.35, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(rx * 0.55, yOffset, rx, ry, 0.35, 0, Math.PI * 2);
      ctx.fill();
    };

    drawLeaf(76, 56, 24, 0.94);
    drawLeaf(36, 66, 22, 0.94);
    drawLeaf(-4, 54, 19, 0.95);
    drawLeaf(-40, 42, 16, 0.95);
    drawLeaf(-72, 28, 13, 0.95);

    // Top microfoam heart crown
    ctx.fillStyle = "rgba(249, 242, 231, 0.96)";
    ctx.beginPath();
    ctx.arc(0, -104, 24, 0, Math.PI * 2);
    ctx.fill();

    // Fine crema pull stem
    ctx.strokeStyle = "#8C4720";
    ctx.lineWidth = 4.5;
    ctx.beginPath();
    ctx.moveTo(0, -118);
    ctx.lineTo(0, 108);
    ctx.stroke();

    ctx.restore();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

/**
 * Generates an organic sculpted coffee bean silhouette with dual lobes & central crease.
 */
function RoastedBean({
  position,
  rotation,
  scale,
  speed,
}: {
  position: [number, number, number];
  rotation: [number, number, number];
  scale: number;
  speed: number;
}) {
  const ref = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.getElapsedTime() * speed;
    ref.current.rotation.y = rotation[1] + t * 0.25;
    ref.current.rotation.x = rotation[0] + Math.sin(t * 0.65) * 0.1;
  });

  return (
    <Float speed={speed * 1.2} rotationIntensity={0.22} floatIntensity={0.32}>
      <group ref={ref} position={position} rotation={rotation} scale={scale}>
        {/* Left & right bean lobes leaving natural center seam */}
        <mesh castShadow position={[-0.22, 0, 0]} scale={[0.78, 0.64, 1.18]}>
          <sphereGeometry args={[0.92, 20, 16]} />
          <meshStandardMaterial
            color="#43281C"
            roughness={0.36}
            metalness={0.06}
          />
        </mesh>
        <mesh castShadow position={[0.22, 0, 0]} scale={[0.78, 0.64, 1.18]}>
          <sphereGeometry args={[0.92, 20, 16]} />
          <meshStandardMaterial
            color="#3B2318"
            roughness={0.38}
            metalness={0.06}
          />
        </mesh>
        {/* Subtle dark roasted seam core */}
        <mesh position={[0, 0.08, 0]} scale={[0.16, 0.48, 1.04]}>
          <capsuleGeometry args={[0.4, 0.85, 6, 12]} />
          <meshStandardMaterial color="#160C08" roughness={0.85} />
        </mesh>
      </group>
    </Float>
  );
}

/**
 * Delicate translucent rising steam wisps over warm coffee.
 */
function RisingSteam({ position }: { position: [number, number, number] }) {
  const wispsRef = useRef<Array<THREE.Mesh | null>>([]);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    wispsRef.current.forEach((mesh, idx) => {
      if (!mesh) return;
      const cycle = ((t * 0.34 + idx * 0.33) % 1);
      mesh.position.y = cycle * 0.56;
      mesh.position.x = Math.sin(t * 1.4 + idx * 2) * 0.035;
      mesh.position.z = Math.cos(t * 1.1 + idx * 1.5) * 0.025;
      const scale = 0.75 + cycle * 0.7;
      mesh.scale.set(scale, 1 + cycle * 0.5, scale);
      const mat = mesh.material as THREE.MeshStandardMaterial;
      mat.opacity = Math.sin(cycle * Math.PI) * 0.14;
    });
  });

  return (
    <group position={position}>
      {[0, 1, 2].map((idx) => (
        <mesh
          key={idx}
          ref={(el) => {
            wispsRef.current[idx] = el;
          }}
        >
          <torusGeometry args={[0.075, 0.022, 10, 24]} />
          <meshStandardMaterial
            color="#F5F0E7"
            transparent
            opacity={0.1}
            roughness={1}
            depthWrite={false}
          />
        </mesh>
      ))}
    </group>
  );
}

/**
 * Study 1: Handcrafted Stoneware Cappuccino Cup + Latte Art + Rising Steam + Poly Haven CC0 Croissant.
 */
function EspressoCroissantStudy() {
  const { scene: croissantGltf } = useGLTF("/models/croissant/croissant_1k.gltf");
  const latteTexture = useMemo(() => createLatteArtTexture(), []);

  useEffect(() => {
    return () => {
      latteTexture.dispose();
    };
  }, [latteTexture]);

  const croissant = useMemo(() => {
    const clone = croissantGltf.clone();
    clone.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        child.castShadow = true;
        child.receiveShadow = true;
      }
    });
    return clone;
  }, [croissantGltf]);

  const cupProfile = useMemo(() => {
    return [
      new THREE.Vector2(0.001, 0),
      new THREE.Vector2(0.17, 0),
      new THREE.Vector2(0.24, 0.06),
      new THREE.Vector2(0.295, 0.22),
      new THREE.Vector2(0.315, 0.36),
      new THREE.Vector2(0.30, 0.375),
      new THREE.Vector2(0.282, 0.36),
      new THREE.Vector2(0.265, 0.21),
      new THREE.Vector2(0.19, 0.065),
      new THREE.Vector2(0.001, 0.055),
    ];
  }, []);

  const saucerProfile = useMemo(() => {
    return [
      new THREE.Vector2(0.001, 0),
      new THREE.Vector2(0.22, 0),
      new THREE.Vector2(0.45, 0.038),
      new THREE.Vector2(0.48, 0.052),
      new THREE.Vector2(0.465, 0.062),
      new THREE.Vector2(0.24, 0.025),
      new THREE.Vector2(0.001, 0.022),
    ];
  }, []);

  return (
    <group position={[0, 0, 0]}>
      {/* Left: Handcrafted Ceramic Cappuccino Cup & Saucer */}
      <group position={[-0.36, 0.005, 0.08]}>
        {/* Matte Espresso-Sand Saucer */}
        <mesh castShadow receiveShadow>
          <latheGeometry args={[saucerProfile, 56]} />
          <meshStandardMaterial
            color="#EDE5D8"
            roughness={0.32}
            metalness={0.04}
          />
        </mesh>

        {/* Gold / Terracotta Saucer Rim Line */}
        <mesh position={[0, 0.056, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.448, 0.468, 56]} />
          <meshStandardMaterial color="#A84F32" roughness={0.35} metalness={0.25} />
        </mesh>

        {/* Cup Body */}
        <mesh position={[0, 0.022, 0]} castShadow receiveShadow>
          <latheGeometry args={[cupProfile, 56]} />
          <meshStandardMaterial
            color="#F5F0E7"
            roughness={0.24}
            metalness={0.04}
          />
        </mesh>

        {/* Sculpted Cup Handle */}
        <mesh
          position={[0.31, 0.21, 0]}
          rotation={[0, 0, -0.18]}
          castShadow
        >
          <torusGeometry args={[0.092, 0.023, 16, 36, Math.PI * 1.15]} />
          <meshStandardMaterial
            color="#F5F0E7"
            roughness={0.24}
            metalness={0.04}
          />
        </mesh>

        {/* Microfoam Rosetta Espresso Surface */}
        <mesh position={[0, 0.345, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.278, 48]} />
          <meshStandardMaterial
            map={latteTexture}
            roughness={0.38}
            metalness={0.02}
          />
        </mesh>

        {/* Brushed Copper Espresso Spoon on Saucer */}
        <group position={[0.16, 0.052, 0.31]} rotation={[0, -0.55, 0]}>
          <mesh castShadow>
            <boxGeometry args={[0.34, 0.012, 0.024]} />
            <meshStandardMaterial color="#C8764B" roughness={0.25} metalness={0.85} />
          </mesh>
          <mesh position={[-0.19, 0.002, 0]} scale={[1.35, 0.35, 1]}>
            <sphereGeometry args={[0.036, 16, 12]} />
            <meshStandardMaterial color="#C8764B" roughness={0.25} metalness={0.85} />
          </mesh>
        </group>

        {/* Rising Steam Wisps */}
        <RisingSteam position={[0, 0.38, 0]} />
      </group>

      {/* Right: Stoneware Pastry Plate + Real CC0 Photorealistic Croissant */}
      <group position={[0.42, 0.005, -0.05]} rotation={[0, -0.35, 0]}>
        <mesh castShadow receiveShadow position={[0, 0.018, 0]}>
          <cylinderGeometry args={[0.42, 0.36, 0.034, 56]} />
          <meshStandardMaterial color="#DFD4C3" roughness={0.42} metalness={0.04} />
        </mesh>
        <mesh position={[0, 0.036, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.38, 0.405, 56]} />
          <meshStandardMaterial color="#72745A" roughness={0.5} />
        </mesh>
        <group position={[0, 0.035, 0]}>
          <Center top>
            <primitive object={croissant} scale={3.65} />
          </Center>
        </group>
      </group>
    </group>
  );
}

/**
 * Study 2: Poly Haven CC0 Porcelain Cafe Service Set.
 */
function PorcelainServiceStudy() {
  const { scene } = useGLTF("/models/tea-set/tea_set_01_1k.gltf");

  const clonedScene = useMemo(() => {
    const copy = scene.clone();
    copy.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        child.castShadow = true;
        child.receiveShadow = true;
      }
    });
    return copy;
  }, [scene]);

  return (
    <Center top>
      <primitive object={clonedScene} scale={2.35} />
    </Center>
  );
}

/**
 * Study 3: Artisan Wood-Fired Vegetarian Margherita Pizza on Walnut Peel.
 */
function WoodFiredPizzaStudy() {
  const toppings = useMemo(
    () => ({
      mozzarella: [
        [0, 0.055, 0],
        [0.24, 0.055, 0.14],
        [-0.22, 0.055, 0.18],
        [0.18, 0.055, -0.22],
        [-0.26, 0.055, -0.15],
        [0.02, 0.055, 0.34],
        [-0.04, 0.055, -0.34],
        [0.36, 0.055, -0.02],
        [-0.36, 0.055, 0.04],
      ] as Array<[number, number, number]>,
      basil: [
        [0.12, 0.068, 0.08, 0.4],
        [-0.14, 0.068, 0.26, -0.7],
        [0.25, 0.068, -0.12, 1.1],
        [-0.28, 0.068, -0.22, 0.2],
        [-0.06, 0.068, -0.14, 1.8],
      ] as Array<[number, number, number, number]>,
      olives: [
        [0.16, 0.062, 0.24],
        [-0.28, 0.062, 0.08],
        [0.08, 0.062, -0.26],
        [0.31, 0.062, 0.15],
        [-0.16, 0.062, -0.29],
      ] as Array<[number, number, number]>,
    }),
    []
  );

  return (
    <group position={[0, 0.015, 0]} rotation={[0, -0.25, 0]}>
      {/* Turned Wooden Pizza Peel & Handle */}
      <mesh castShadow receiveShadow position={[0, 0.014, 0]}>
        <cylinderGeometry args={[0.84, 0.82, 0.028, 64]} />
        <meshStandardMaterial color="#8A5E3B" roughness={0.68} />
      </mesh>
      <mesh castShadow receiveShadow position={[0, 0.014, 1.04]}>
        <boxGeometry args={[0.16, 0.026, 0.48]} />
        <meshStandardMaterial color="#7D5434" roughness={0.68} />
      </mesh>

      {/* Blistered Golden Sourdough Crust Rim */}
      <mesh castShadow receiveShadow position={[0, 0.048, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.68, 0.058, 20, 64]} />
        <meshStandardMaterial color="#D49556" roughness={0.78} />
      </mesh>

      {/* Baked Dough Base + Tomato Marinara Layer */}
      <mesh receiveShadow position={[0, 0.04, 0]}>
        <cylinderGeometry args={[0.67, 0.67, 0.022, 64]} />
        <meshStandardMaterial color="#B13E24" roughness={0.42} />
      </mesh>

      {/* Melted Fresh Mozzarella Medallions */}
      {toppings.mozzarella.map((pos, idx) => (
        <mesh
          key={`moz-${idx}`}
          position={pos}
          scale={[1.15, 0.25, 0.95]}
          castShadow
        >
          <sphereGeometry args={[0.105, 20, 14]} />
          <meshStandardMaterial color="#F7F1E2" roughness={0.28} />
        </mesh>
      ))}

      {/* Fresh Garden Basil Leaves */}
      {toppings.basil.map(([x, y, z, rot], idx) => (
        <mesh
          key={`basil-${idx}`}
          position={[x, y, z]}
          rotation={[0.08, rot, 0.05]}
          scale={[1.35, 0.14, 0.72]}
          castShadow
        >
          <sphereGeometry args={[0.068, 14, 10]} />
          <meshStandardMaterial color="#3F6B36" roughness={0.5} />
        </mesh>
      ))}

      {/* Black Olive Rings */}
      {toppings.olives.map((pos, idx) => (
        <mesh
          key={`olive-${idx}`}
          position={pos}
          rotation={[Math.PI / 2, 0, 0]}
          castShadow
        >
          <torusGeometry args={[0.032, 0.012, 10, 20]} />
          <meshStandardMaterial color="#1E1B18" roughness={0.35} />
        </mesh>
      ))}
    </group>
  );
}

function InteractiveTableStage({
  study,
  scrollOffset,
  pointer,
}: {
  study: CulinaryStudy;
  scrollOffset: number;
  pointer: { x: number; y: number };
}) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    const targetRotY = pointer.x * 0.22 + (scrollOffset - 0.5) * 0.4;
    const targetRotX = pointer.y * 0.075;
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      targetRotY,
      Math.min(1, delta * 3.5)
    );
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      targetRotX,
      Math.min(1, delta * 3.5)
    );
  });

  return (
    <group ref={groupRef} position={[0, -0.1, 0]}>
      <Suspense fallback={null}>
        {study === "espresso-croissant" && <EspressoCroissantStudy />}
        {study === "porcelain-service" && <PorcelainServiceStudy />}
        {study === "artisan-pizza" && <WoodFiredPizzaStudy />}
      </Suspense>

      {/* Warm Walnut & Brushed Terracotta Architectural Table Pedestal */}
      <mesh position={[0, -0.045, 0]} receiveShadow>
        <cylinderGeometry args={[1.38, 1.44, 0.08, 64]} />
        <meshStandardMaterial
          color="#3A2820"
          roughness={0.54}
          metalness={0.08}
        />
      </mesh>
      <mesh position={[0, -0.004, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.33, 1.372, 64]} />
        <meshStandardMaterial
          color="#A84F32"
          roughness={0.38}
          metalness={0.3}
        />
      </mesh>
    </group>
  );
}

export default function ThreeDScene({
  mood,
  study,
  autoRotate,
  scrollOffset,
  pointer,
}: ThreeDSceneProps) {
  const isMorning = mood === "morning";

  return (
    <Canvas
      shadows
      dpr={[1, 1.75]}
      camera={{ position: [0.38, 1.58, 2.85], fov: 36, near: 0.1, far: 30 }}
      gl={{
        antialias: true,
        powerPreference: "default",
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: isMorning ? 1.12 : 0.98,
      }}
      className="h-full w-full cursor-grab active:cursor-grabbing"
    >
      <color attach="background" args={["#251A16"]} />
      <fog attach="fog" args={["#251A16", 5.5, 12]} />

      {/* Studio Warm Lighting */}
      <ambientLight intensity={isMorning ? 0.58 : 0.36} color="#F5F0E7" />
      <directionalLight
        position={[3.5, 4.8, 3.2]}
        intensity={isMorning ? 2.2 : 1.55}
        color={isMorning ? "#FFF4E4" : "#FFB88C"}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-bias={-0.0004}
      />
      <spotLight
        position={[-3.2, 3.4, -2]}
        angle={0.5}
        penumbra={0.9}
        intensity={isMorning ? 1.25 : 1.95}
        color="#A84F32"
      />
      <pointLight
        position={[0, 1.8, 2.2]}
        intensity={isMorning ? 0.7 : 1.0}
        color="#DCCBB5"
      />

      {/* Self-Contained Studio Environment Lightformers */}
      <Environment resolution={256}>
        <Lightformer
          form="rect"
          intensity={isMorning ? 2.6 : 1.7}
          color="#FFF7EB"
          scale={[6, 4, 1]}
          position={[0, 4, 2]}
          rotation={[Math.PI / 3, 0, 0]}
        />
        <Lightformer
          form="circle"
          intensity={1.5}
          color="#A84F32"
          scale={3}
          position={[-4, 1.5, -1]}
          rotation={[0, Math.PI / 2, 0]}
        />
        <Lightformer
          form="rect"
          intensity={1.2}
          color="#DCCBB5"
          scale={[5, 2, 1]}
          position={[4, 1, 1]}
          rotation={[0, -Math.PI / 2, 0]}
        />
      </Environment>

      <InteractiveTableStage
        study={study}
        scrollOffset={scrollOffset}
        pointer={pointer}
      />

      {COFFEE_BEAN_POSITIONS.map((bean, i) => (
        <RoastedBean
          key={i}
          position={bean.pos}
          rotation={bean.rot}
          scale={bean.scale}
          speed={bean.speed}
        />
      ))}

      <ContactShadows
        position={[0, -0.105, 0]}
        opacity={0.58}
        scale={5.5}
        blur={2.2}
        far={2}
        color="#120B08"
      />

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate={autoRotate}
        autoRotateSpeed={0.65}
        minPolarAngle={Math.PI / 5}
        maxPolarAngle={Math.PI / 2.3}
        dampingFactor={0.06}
        enableDamping
        rotateSpeed={0.55}
      />
    </Canvas>
  );
}

useGLTF.preload("/models/croissant/croissant_1k.gltf");
