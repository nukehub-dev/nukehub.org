import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer, OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { useAccentColor } from "./useAccentColor";
import type { MotionValue } from "framer-motion";
import type { Reactor } from "./ReactorCanvas";

// Reflections from broad overhead panels and narrow edge lights. Render the
// environment once, so the metal has highlights without a remote HDR download.
function Studio({ accent }: { accent: string }) {
  return (
    <>
      <Environment resolution={128} frames={1}>
        <Lightformer
          position={[0, 5, 0]}
          rotation-x={Math.PI / 2}
          scale={[7, 3, 1]}
          intensity={3}
        />
        <Lightformer
          position={[-4, 1, 1]}
          rotation-y={Math.PI / 2}
          scale={[2, 8, 1]}
          intensity={4}
          color="#edf4ff"
        />
        <Lightformer
          position={[4, 0, 1]}
          rotation-y={-Math.PI / 2}
          scale={[1, 10, 1]}
          intensity={5}
        />
        <Lightformer
          position={[0, -3, 4]}
          scale={[9, 0.8, 1]}
          intensity={2}
          color={accent}
        />
      </Environment>
      <hemisphereLight intensity={0.7} color="#c6d6ef" groundColor="#43323a" />
      <directionalLight position={[-4, 6, 4]} intensity={2.2} />
      <directionalLight position={[2, 2, -4]} color={accent} intensity={6} />
    </>
  );
}

// Layer a bright filament and a wider translucent envelope inside the coils.
function Plasma({
  stellarator,
  accent,
  paused,
}: {
  stellarator: boolean;
  accent: string;
  paused?: boolean;
}) {
  const shader = useRef<THREE.ShaderMaterial>(null);
  const uniforms = useMemo(
    () => ({
      time: { value: 0 },
      tint: {
        value: new THREE.Color(accent).multiplyScalar(stellarator ? 1.6 : 1),
      },
      twist: { value: stellarator ? 1 : 0 },
    }),
    [accent, stellarator],
  );
  useFrame((_, dt) => {
    if (!paused && shader.current)
      shader.current.uniforms.time.value += Math.min(dt, 0.08);
  });

  return (
    <mesh rotation-x={-Math.PI / 2}>
      <torusGeometry
        args={[stellarator ? 2.37 : 1.55, stellarator ? 0.245 : 0.56, 48, 160]}
      />
      <shaderMaterial
        ref={shader}
        transparent
        depthWrite={false}
        uniforms={uniforms}
        vertexShader={`
        uniform float twist;
        varying vec2 angles;
        varying float facing;
        void main(){
          angles = uv * 6.2831853;
          vec3 p = position;
          p.z += twist * .06 * sin(5. * angles.x);
          vec4 eye = modelViewMatrix * vec4(p,1.);
          facing = dot(normalMatrix * normal, normalize(-eye.xyz));
          gl_Position = projectionMatrix * eye;
        }
      `}
        fragmentShader={`
        varying vec2 angles;
        varying float facing;
        uniform vec3 tint;
        uniform float time;
        void main(){
          float a = angles.x;
          float b = angles.y;
          float wave = b + .2 * sin(3.*a - time) + .09 * cos(5.*a + time);
          float strands = pow(.5+.5*cos(31.*wave + 4.*a - time*2.), 6.);
          float energy = pow(max(facing,0.), 6.);
          float core = pow(energy, 4.) * (.65 + .35 * sin(wave*22. - time*3.));
          vec3 color = tint * (1.3 + 2.*energy + strands) + vec3(1.) * core;
          gl_FragColor = vec4(color, smoothstep(.02,.98,facing) * (.44 + .65*energy + strands*.43));
          #include <colorspace_fragment>
        }
      `}
      />
    </mesh>
  );
}

interface SceneProps {
  model: Reactor;
  paused?: boolean;
  orbitControls?: boolean;
  scroll?: MotionValue<number>;
  intro?: boolean;
  onReady?: () => void;
  onEntered?: () => void;
}

// Scroll can unmount a stage and later bring it back. Retain the three
// source assets and retry failed requests on the next visit.
const models = new Map<Reactor, Promise<THREE.Group>>();

function loadModel(model: Reactor) {
  const cached = models.get(model);
  if (cached) return cached;
  const request = new GLTFLoader()
    .loadAsync(`/assets/models/${model}.glb`)
    .then(({ scene }) => scene);
  models.set(model, request);
  request.catch(() => models.delete(model));
  return request;
}

// Retint windings and fuel glow while preserving the steel highlights.
function finish(scene: THREE.Group, accent: string) {
  const scan = new THREE.Uniform(1.2);
  const tint = new THREE.Color(accent);
  const materials = new Map<string, THREE.MeshStandardMaterial>();
  const assembly = scene.clone();
  assembly.traverse((node) => {
    if (!(node instanceof THREE.Mesh)) return;
    const slot = node.material.name;
    let material = materials.get(slot);
    if (!material) {
      const surface: THREE.MeshStandardMaterial = node.material.clone();
      if (slot === "copper" || slot === "bronze" || slot === "blue") {
        surface.color
          .copy(tint)
          .multiplyScalar(slot === "bronze" ? 0.75 : 1.65);
        surface.emissive.copy(tint);
        surface.emissiveIntensity = slot === "blue" ? 2 : 0.14;
        surface.metalness = slot === "blue" ? 0.1 : 0.63;
      } else {
        surface.color.lerp(tint, slot === "iron" ? 0.16 : 0.045);
      }
      // A single sweep replaces the contour drawing with lit metal. Use
      // projected view coordinates so the edge stays level during the orbit.
      surface.onBeforeCompile = (shader) => {
        shader.uniforms.scan = scan;
        shader.uniforms.ink = { value: tint };
        shader.fragmentShader =
          "uniform float scan; uniform vec3 ink;\n" +
          shader.fragmentShader.replace(
            "#include <opaque_fragment>",
            `
            if (scan < 1.1) {
              float y = vViewPosition.y / (vViewPosition.z * .277);
              float rim = pow(1. - clamp(dot(normalize(vViewPosition), normal), 0., 1.), 2.);
              float rulings = .5 + .5 * cos(y * 400.);
              vec3 drawing = ink * (.08 + rim * 2.4 + rulings * .12);
              outgoingLight = mix(outgoingLight, drawing, smoothstep(-.04,.04,y - scan));
              outgoingLight += ink * 3. * exp(-55. * abs(y - scan));
            }
            #include <opaque_fragment>
          `,
          );
      };
      material = surface;
      materials.set(slot, surface);
    }
    node.material = material;
  });
  return { assembly, materials, scan };
}

function Assembly({
  model,
  orbitControls,
  onReady,
  paused,
  scene,
  accent,
  plasmaAccent,
  scroll,
  intro,
  onEntered,
}: SceneProps & { scene: THREE.Group; accent: string; plasmaAccent: string }) {
  const { assembly, materials, scan } = useMemo(
    () => finish(scene, accent),
    [scene, accent],
  );
  useEffect(
    () => () => {
      materials.forEach((material) => material.dispose());
      assembly.traverse((node) => {
        if (node instanceof THREE.InstancedMesh) node.dispose();
      });
    },
    [materials, assembly],
  );
  // The accent changes the cloned materials, including their shared uniform.
  const scanRef = useRef(scan);
  useLayoutEffect(() => {
    scanRef.current = scan;
  }, [scan]);
  const pivot = useRef<THREE.Group>(null);
  const elapsed = useRef(0);
  const ready = useRef(false);
  const pwr = model === "pwr";
  const stellarator = model === "w7x";
  const opening = model === "tokamak";

  useFrame((_, dt) => {
    if (!ready.current) {
      ready.current = true;
      onReady?.();
    }
    if (!pivot.current || orbitControls) return;
    if (!paused) elapsed.current += Math.min(dt, 0.25);
    const t = elapsed.current;
    const duration = opening ? 4.2 : 2.3;
    const entry = intro ? Math.max(0, 1 - t / duration) ** 3 : 0;
    if (intro && !entry) onEntered?.();
    scanRef.current.value =
      opening && intro ? Math.min(1.2, t * 0.95 - 0.95) : 1.2;
    // The opening starts over the windings. Pull back on an arc to reveal
    // the plasma, then let the visitor's scroll carry the camera past it.
    if (paused && t > 0) return;
    const travel = (scroll?.get() ?? 0.5) - 0.5;
    const drift = Math.sin(t * 0.21);
    pivot.current.position.z = opening
      ? 5.2 * entry + travel * 1.6
      : entry * 1.1;
    pivot.current.rotation.set(
      (pwr ? 0.2 : stellarator ? 0.66 : 0.43) +
        (opening ? 0.91 : 0.23) * entry +
        travel * 0.42 +
        0.045 * drift,
      stellarator
        ? 0.07 * t + travel * 1.4
        : 0.16 + 0.22 * drift - (opening ? 1.25 : 0.45) * entry + travel * 0.45,
      (pwr ? -0.12 : -0.24) + entry * 0.38,
      "ZXY",
    );
  });

  return (
    <group ref={pivot} position-y={pwr ? 0 : 0.27}>
      <group position-y={pwr ? -0.25 : 0} scale={pwr ? 0.84 : 0.985}>
        <primitive object={assembly} />
        {!pwr && (
          <Plasma
            stellarator={stellarator}
            accent={plasmaAccent}
            paused={paused}
          />
        )}
        <pointLight
          color={accent}
          intensity={pwr ? 4 : 9}
          position={[0, pwr ? -0.45 : 0, pwr ? 1.13 : 1.67]}
          distance={3.5}
        />
      </group>
    </group>
  );
}

export default function ReactorScene(props: SceneProps) {
  const { model } = props;
  const primary = useAccentColor();
  // Soften the W7-X metal and its reflections in both themes. The plasma
  // uses the full site accent independently of the studio lighting.
  const accent = useMemo(() => {
    if (model !== "w7x") return primary;
    const tint = new THREE.Color(primary)
      .multiplyScalar(0.51)
      .lerp(new THREE.Color("#434b52"), 0.24);
    return `#${tint.getHexString()}`;
  }, [primary, model]);
  const [loaded, setLoaded] = useState<{
    model: Reactor;
    scene: THREE.Group;
  }>();
  useEffect(() => {
    let active = true;
    loadModel(model).then(
      (scene) => {
        if (active) setLoaded({ model, scene });
      },
      () => {
        // Keep this model's static poster in place.
        if (active) setLoaded(undefined);
      },
    );
    return () => {
      active = false;
    };
  }, [model]);
  const scene = loaded?.model === model ? loaded.scene : undefined;

  return (
    <Canvas
      camera={{ position: [0, 0, 10.6], fov: 31, near: 0.1, far: 40 }}
      gl={{ alpha: true, antialias: true }}
      dpr={[1, 1.35]}
      frameloop={props.paused || !scene ? "demand" : "always"}
    >
      <Studio accent={accent} />
      {scene && (
        <Assembly
          accent={accent}
          plasmaAccent={primary}
          key={model}
          scene={scene}
          {...props}
        />
      )}
      {props.orbitControls && (
        <OrbitControls makeDefault minDistance={4} maxDistance={25} />
      )}
    </Canvas>
  );
}
