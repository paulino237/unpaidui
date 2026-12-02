"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
  useVelocity,
  type MotionValue,
} from "motion/react";
import { softEase, useReducedMotion } from "@/lib/motion";
import { markIntroDone } from "@/lib/intro";
import { MagneticLink } from "@/components/magnetic-link";

const HERO_IMAGES = [
  "https://images.unsplash.com/photo-1779881718722-5e7fa09fad7f?q=80&w=770&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1780150048191-2e1eefe95665?q=80&w=812&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1778051131564-192e359b601d?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1779465190086-021c2012bc4c?q=80&w=770&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1779630541798-1f3d987aa440?q=80&w=770&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1776715139438-c4b4076cc592?q=80&w=770&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1769968065389-60c3a887d14c?q=80&w=776&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1775668076243-1676696bf27e?q=80&w=778&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1773698719619-51e67f93a39f?q=80&w=818&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1771153568007-92b0997828ae?q=80&w=770&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
];

const IMG_COUNT = HERO_IMAGES.length;

const RINGS = [
  { radiusVmax: 20, radiusMax: 280, duration: 50, count: 9, phase: 0 },
  { radiusVmax: 38.5, radiusMax: 580, duration: 85, count: 13, phase: 24 },
  { radiusVmax: 57, radiusMax: 880, duration: 120, count: 17, phase: 42 },
  { radiusVmax: 75.5, radiusMax: 1180, duration: 155, count: 21, phase: 60 },
];

const DEG2RAD = Math.PI / 180;

const VERTEX_SHADER = `
  uniform vec2 uQuadSize;
  varying vec2 vLocal;
  varying vec2 vWorld;
  void main() {
    vLocal = position.xy * uQuadSize;
    vec4 world = modelMatrix * vec4(vLocal, 0.0, 1.0);
    vWorld = world.xy;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`;

const FRAGMENT_SHADER = `
  uniform sampler2D uMap;
  uniform float uHasMap;
  uniform vec2 uTileHalf;
  uniform float uRadius;
  uniform vec2 uImgCenter;
  uniform float uImgSize;
  uniform vec4 uBorder;
  uniform vec4 uFade;
  uniform vec2 uBottomFade;
  varying vec2 vLocal;
  varying vec2 vWorld;

  float sdRoundRect(vec2 p, vec2 b, float r) {
    vec2 q = abs(p) - b + r;
    return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
  }

  void main() {
    float d = sdRoundRect(vLocal, uTileHalf, uRadius);
    float shape = 1.0 - smoothstep(-0.75, 0.75, d);
    if (shape <= 0.001) discard;

    vec2 uv = (vWorld - uImgCenter) / uImgSize + 0.5;
    vec4 tex = texture2D(uMap, uv);
    vec3 rgb = mix(vec3(0.0), tex.rgb, uHasMap);
    float alpha = uHasMap;

    float border = (1.0 - smoothstep(0.5, 1.5, abs(d + 1.0))) * uBorder.a;
    rgb = mix(rgb, uBorder.rgb, border);
    alpha = max(alpha, border);

    vec2 q = vec2(vWorld.x / uFade.x, (vWorld.y - uFade.z) / uFade.y);
    float t = length(q);
    float fade = t < 0.42
      ? mix(0.0, 0.5, clamp((t - 0.24) / 0.18, 0.0, 1.0))
      : t < 0.62
        ? mix(0.5, 0.9, clamp((t - 0.42) / 0.20, 0.0, 1.0))
        : mix(0.9, 1.0, clamp((t - 0.62) / 0.16, 0.0, 1.0));

    float bottom = clamp((vWorld.y - uBottomFade.x) / uBottomFade.y, 0.0, 1.0);

    gl_FragColor = vec4(rgb, shape * alpha * fade * bottom);
  }
`;

let colorProbeCtx: CanvasRenderingContext2D | null = null;

function parseCssColor(cssColor: string): [number, number, number, number] {
  if (!colorProbeCtx) {
    const c = document.createElement("canvas");
    c.width = 1;
    c.height = 1;
    colorProbeCtx = c.getContext("2d", { willReadFrequently: true });
  }
  if (!colorProbeCtx) return [0, 0, 0, 0.15];
  colorProbeCtx.clearRect(0, 0, 1, 1);
  colorProbeCtx.fillStyle = cssColor;
  colorProbeCtx.fillRect(0, 0, 1, 1);
  const [r, g, b, a] = colorProbeCtx.getImageData(0, 0, 1, 1).data;
  return [(r ?? 0) / 255, (g ?? 0) / 255, (b ?? 0) / 255, (a ?? 0) / 255];
}

function OrbitalTiles({
  images,
  reduced,
  velocity,
}: {
  images: React.RefObject<HTMLImageElement[]>;
  reduced: boolean;
  velocity: MotionValue<number>;
}) {
  const { size, gl } = useThree();
  const meshRefs = useRef<(THREE.Mesh | null)[]>([]);
  const texturesRef = useRef<(THREE.Texture | undefined)[]>([]);
  const stateRef = useRef({
    angles: RINGS.map(() => 0),
    boosts: RINGS.map(() => 0),
  });

  const geometry = useMemo(() => new THREE.PlaneGeometry(1, 1), []);

  useEffect(() => () => geometry.dispose(), [geometry]);

  useEffect(() => {
    const textures = texturesRef.current;
    return () => {
      textures.forEach((t) => t?.dispose());
    };
  }, []);

  const tiles = useMemo(
    () =>
      RINGS.flatMap((ring, ringIdx) =>
        Array.from({ length: ring.count }, (_, idx) => {
          const seed = 53 * ringIdx + 17 * idx;
          const panAngle = ((37 * seed) % 360) * DEG2RAD;
          const uniforms = {
            uMap: { value: null as THREE.Texture | null },
            uHasMap: { value: 0 },
            uQuadSize: { value: new THREE.Vector2(1, 1) },
            uTileHalf: { value: new THREE.Vector2(1, 1) },
            uRadius: { value: 20 },
            uImgCenter: { value: new THREE.Vector2(0, 0) },
            uImgSize: { value: 236 },
            uBorder: { value: new THREE.Vector4(0, 0, 0, 0.15) },
            uFade: { value: new THREE.Vector4(1, 1, 0, 0) },
            uBottomFade: { value: new THREE.Vector2(0, 1) },
          };
          const material = new THREE.ShaderMaterial({
            uniforms,
            vertexShader: VERTEX_SHADER,
            fragmentShader: FRAGMENT_SHADER,
            transparent: true,
            depthWrite: false,
            depthTest: false,
          });
          return {
            ring: ringIdx,
            staticAngle: (ring.phase + (360 / ring.count) * idx) * DEG2RAD,
            rounding: 20 + (seed % 14),
            panX: 22 * Math.cos(panAngle),
            panY: 22 * Math.sin(panAngle),
            img: (9 * ringIdx + idx) % IMG_COUNT,
            uniforms,
            material,
          };
        })
      ),
    []
  );

  useEffect(
    () => () => {
      tiles.forEach((tile) => tile.material.dispose());
    },
    [tiles]
  );

  const layout = useMemo(() => {
    const vh = typeof window !== "undefined" ? window.innerHeight : size.height;
    const w = size.width;
    const vmax = Math.max(w, vh) / 100;
    return {
      radii: RINGS.map((r) => Math.min(r.radiusVmax * vmax, r.radiusMax)),
      tileW: Math.min(144, 0.14 * w),
      imgSize: Math.min(236, 0.225 * w),
    };
  }, [size.width, size.height]);

  useEffect(() => {
    const tileH = 0.75 * layout.tileW;
    const fadeRx = 1.2 * Math.min(size.width, 1800);
    const fadeRy = 1.05 * size.height;
    const bottomHeight = Math.min(340, 0.28 * size.height);
    const bottomEdgeY = -size.height / 2;

    tiles.forEach((tile) => {
      tile.uniforms.uQuadSize.value.set(layout.tileW + 2, tileH + 2);
      tile.uniforms.uTileHalf.value.set(layout.tileW / 2, tileH / 2);
      tile.uniforms.uRadius.value = Math.min(tile.rounding, tileH / 2);
      tile.uniforms.uImgSize.value = layout.imgSize;
      tile.uniforms.uFade.value.set(fadeRx, fadeRy, 0, 0);
      tile.uniforms.uBottomFade.value.set(bottomEdgeY, bottomHeight);
    });
  }, [tiles, layout, size.width, size.height]);

  useEffect(() => {
    const updateBorderColor = () => {
      const [r, g, b, a] = parseCssColor(getComputedStyle(gl.domElement).color);
      tiles.forEach((tile) => tile.uniforms.uBorder.value.set(r, g, b, a));
    };
    updateBorderColor();
    const timer = window.setInterval(updateBorderColor, 1000);
    return () => window.clearInterval(timer);
  }, [tiles, gl]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.064);
    const targetBoost = reduced ? 0 : Math.min(Math.abs(velocity.get()) / 300, 14);
    const { angles, boosts } = stateRef.current;

    RINGS.forEach((ring, idx) => {
      const prevBoost = boosts[idx] ?? 0;
      const nextBoost = prevBoost + (targetBoost - prevBoost) * (1 - Math.exp(-dt / (0.1 + 0.14 * idx)));
      boosts[idx] = nextBoost;
      if (!reduced) {
        const angularSpeed = (360 / ring.duration) * DEG2RAD;
        angles[idx] = (angles[idx] ?? 0) + dt * angularSpeed * (1 + nextBoost * (1 + 0.6 * idx));
      }
    });

    const loadedImages = images.current;
    tiles.forEach((tile, idx) => {
      const mesh = meshRefs.current[idx];
      if (!mesh) return;
      const expand = 1 + ((boosts[tile.ring] ?? 0) / 14) * (0.08 + 0.06 * tile.ring);
      const radius = (layout.radii[tile.ring] ?? 0) * expand;
      const angle = (angles[tile.ring] ?? 0) + tile.staticAngle;
      const px = radius * Math.sin(angle);
      const py = radius * Math.cos(angle);

      mesh.position.set(px, py, 0);
      mesh.rotation.z = -(angle + Math.PI / 2);
      tile.uniforms.uImgCenter.value.set(px + tile.panX, py - tile.panY);

      if (!tile.uniforms.uMap.value) {
        let tex = texturesRef.current[tile.img];
        if (!tex) {
          const img = loadedImages[tile.img];
          if (img && img.complete && img.naturalWidth > 0) {
            tex = new THREE.Texture(img);
            tex.colorSpace = THREE.SRGBColorSpace;
            tex.anisotropy = Math.min(4, gl.capabilities.getMaxAnisotropy());
            tex.needsUpdate = true;
            texturesRef.current[tile.img] = tex;
          }
        }
        if (tex) {
          tile.uniforms.uMap.value = tex;
          tile.uniforms.uHasMap.value = 1;
        }
      }
    });
  });

  return (
    <>
      {tiles.map((tile, idx) => (
        <mesh
          key={idx}
          geometry={geometry}
          frustumCulled={false}
          ref={(el) => {
            meshRefs.current[idx] = el;
          }}
        >
          <primitive object={tile.material} attach="material" />
        </mesh>
      ))}
    </>
  );
}

function OrbitalCanvas({ images }: { images: React.RefObject<HTMLImageElement[]> }) {
  const reduced = useReducedMotion();
  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);

  return (
    <div className="text-border absolute inset-0">
      <Canvas
        orthographic
        flat
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 100], zoom: 1, near: 0.1, far: 1000 }}
        gl={{ alpha: true, antialias: false, powerPreference: "high-performance" }}
        resize={{ scroll: false, offsetSize: true }}
        style={{ position: "absolute", inset: 0 }}
      >
        <OrbitalTiles images={images} reduced={reduced} velocity={velocity} />
      </Canvas>
    </div>
  );
}

function Preloader({ progress }: { progress: number }) {
  return (
    <motion.div
      exit={{ opacity: 0 }}
      transition={{ duration: 0.7, ease: softEase }}
      aria-hidden="true"
      className="bg-background fixed inset-0 z-40 flex items-center justify-center"
    >
      <p className="text-foreground absolute top-6 left-6 text-[clamp(88px,15vw,200px)] leading-none font-medium tracking-tighter sm:top-10 sm:left-10">
        Loading...
      </p>

      <div
        className="relative"
        style={{ width: "clamp(120px, 14vw, 170px)", aspectRatio: "3 / 4" }}
      >
        {Array.from({ length: 8 }, (_, idx) => {
          const visible = progress >= ((idx + 1) * 100) / 8;
          return (
            <motion.div
              key={idx}
              initial={false}
              animate={visible ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.5 }}
              transition={{ duration: 0.5, ease: softEase }}
              className="border-border/30 absolute inset-0 overflow-hidden rounded-2xl border"
            >
              <Image
                src={HERO_IMAGES[(3 * idx) % IMG_COUNT] ?? ""}
                alt=""
                width={340}
                height={453}
                unoptimized
                loading="eager"
                className="h-full w-full object-cover"
              />
            </motion.div>
          );
        })}
      </div>

      <p className="text-foreground absolute right-6 bottom-6 text-[clamp(88px,15vw,200px)] leading-none font-medium tracking-tighter tabular-nums sm:right-10 sm:bottom-10">
        {progress}
      </p>
    </motion.div>
  );
}

export function Hero() {
  const reduced = useReducedMotion();
  const [loading, setLoading] = useState(true);
  const [loadedCount, setLoadedCount] = useState(0);
  const [progress, setProgress] = useState(1);
  const imageRefs = useRef<HTMLImageElement[]>([]);
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const fadeOpacity = useTransform(scrollYProgress, [0, 0.45], [1, 0]);

  useEffect(() => {
    let cancelled = false;
    for (let i = 0; i < IMG_COUNT; i += 1) {
      const img = new window.Image();
      const onDone = () => {
        if (!cancelled) setLoadedCount((c) => c + 1);
      };
      img.onload = onDone;
      img.onerror = onDone;
      img.crossOrigin = "anonymous";
      img.src = HERO_IMAGES[i % IMG_COUNT] ?? "";
      imageRefs.current[i] = img;
    }
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (reduced) markIntroDone();
  }, [reduced]);

  useEffect(() => {
    if (!loading) return;
    const timer = window.setInterval(() => {
      setProgress((prev) =>
        Math.min(prev + 2, Math.max(Math.round((loadedCount / IMG_COUNT) * 100), prev))
      );
    }, 28);
    return () => window.clearInterval(timer);
  }, [loading, loadedCount]);

  useEffect(() => {
    if (!loading || progress < 100) return;
    const timer = window.setTimeout(() => {
      setLoading(false);
      markIntroDone();
    }, 450);
    return () => window.clearTimeout(timer);
  }, [loading, progress]);

  const ready = reduced || !loading;

  useEffect(() => {
    if (ready) return;
    const { documentElement } = document;
    const prevOverflow = documentElement.style.overflow;
    documentElement.style.overflow = "hidden";
    return () => {
      documentElement.style.overflow = prevOverflow;
    };
  }, [ready]);

  const entrance = (delay: number) => ({
    initial: false as const,
    animate: ready ? { opacity: 1, y: 0 } : { opacity: 0, y: reduced ? 0 : 24 },
    transition: reduced
      ? { duration: 0.01 }
      : ready
      ? { duration: 0.7, ease: softEase, delay: delay + 0.35 }
      : { duration: 0 },
  });

  return (
    <section
      ref={sectionRef}
      className="relative flex h-svh min-h-[640px] items-center justify-center"
    >
      <motion.div
        style={{ opacity: reduced ? 1 : fadeOpacity }}
        className="absolute inset-0 flex items-center justify-center"
      >
        <motion.div
          initial={false}
          animate={ready ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.96 }}
          transition={
            reduced
              ? { duration: 0.01 }
              : ready
              ? { duration: 1.3, ease: softEase, delay: 0.15 }
              : { duration: 0 }
          }
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
        >
          <OrbitalCanvas images={imageRefs} />
        </motion.div>

        <div className="relative z-10 flex max-w-3xl flex-col items-center px-6 text-center">
          <motion.h1
            {...entrance(0.2)}
            className="text-foreground mt-5 text-[clamp(44px,7.5vw,84px)] leading-[1.02] font-medium tracking-tight text-balance"
          >
            Hyperreal photos and film
          </motion.h1>
          <motion.p
            {...entrance(0.32)}
            className="text-muted-foreground mt-6 max-w-md text-base leading-relaxed"
          >
            Cortex generates film-quality photos and video on your phone. Every result is carefully reviewed.
          </motion.p>
          <motion.div {...entrance(0.44)} className="mt-9 flex items-center gap-3">
            <MagneticLink
              href="#sign-up"
              reduce={reduced}
              className="focus-ring bg-foreground text-background inline-flex h-13 items-center rounded-full px-8 text-sm font-medium whitespace-nowrap transition-opacity hover:opacity-85"
            >
              Get the app
            </MagneticLink>
            <a
              href="#product"
              className="focus-ring bg-background text-foreground border-border hover:bg-muted inline-flex h-13 items-center rounded-full border px-8 text-sm font-medium whitespace-nowrap transition-colors"
            >
              See how it works
            </a>
          </motion.div>
        </div>
      </motion.div>

      <AnimatePresence>
        {!ready && <Preloader key="intro" progress={progress} />}
      </AnimatePresence>
    </section>
  );
}
