"use client";

import * as React from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { OrbStatus } from "@/components/ui";

const ORB_COLOR_TARGETS: Record<
  OrbStatus,
  { light: THREE.Color; dark: THREE.Color; rim: THREE.Color }
> = {
  mint: {
    light: new THREE.Color("#A8E6CF"),
    dark: new THREE.Color("#7FD1AE"),
    rim: new THREE.Color("#D8F7EA"),
  },
  amber: {
    light: new THREE.Color("#F6C667"),
    dark: new THREE.Color("#F2A93B"),
    rim: new THREE.Color("#FDE6B4"),
  },
  coral: {
    light: new THREE.Color("#F5A097"),
    dark: new THREE.Color("#EE7F73"),
    rim: new THREE.Color("#FCD3CE"),
  },
};

const VERTEX_SHADER = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vViewPosition;

  void main() {
    vNormal = normalize(normalMatrix * normal);
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    vViewPosition = -mvPosition.xyz;
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  uniform vec3 uColorLight;
  uniform vec3 uColorDark;
  uniform vec3 uColorRim;
  uniform float uTime;

  varying vec3 vNormal;
  varying vec3 vViewPosition;

  void main() {
    vec3 normal = normalize(vNormal);
    vec3 viewDir = normalize(vViewPosition);
    float fresnel = pow(1.0 - max(dot(normal, viewDir), 0.0), 2.3);

    float verticalMix = clamp(normal.y * 0.5 + 0.5, 0.0, 1.0);
    vec3 baseColor = mix(uColorDark, uColorLight, verticalMix);

    float shimmer = 0.06 * sin(uTime * 1.6 + normal.x * 2.5 + normal.y * 2.0);
    vec3 finalColor = mix(baseColor, uColorRim, clamp(fresnel * 0.72 + shimmer, 0.0, 1.0));

    float alpha = mix(0.86, 0.98, fresnel);
    gl_FragColor = vec4(finalColor, alpha);
  }
`;

export function OrbShaderMesh({
  status,
  position = [0, 0, 0],
  radius = 1.15,
}: {
  status: OrbStatus;
  position?: [number, number, number];
  radius?: number;
}) {
  const meshRef = React.useRef<THREE.Mesh>(null);
  const haloRef = React.useRef<THREE.Mesh>(null);

  const uniforms = React.useMemo(
    () => ({
      uColorLight: { value: ORB_COLOR_TARGETS.mint.light.clone() },
      uColorDark: { value: ORB_COLOR_TARGETS.mint.dark.clone() },
      uColorRim: { value: ORB_COLOR_TARGETS.mint.rim.clone() },
      uTime: { value: 0 },
    }),
    []
  );

  useFrame((state, delta) => {
    const target = ORB_COLOR_TARGETS[status];
    const lerpFactor = Math.min(1, delta * 5.5);

    uniforms.uColorLight.value.lerp(target.light, lerpFactor);
    uniforms.uColorDark.value.lerp(target.dark, lerpFactor);
    uniforms.uColorRim.value.lerp(target.rim, lerpFactor);
    uniforms.uTime.value = state.clock.elapsedTime;

    const breatheScale = 1 + Math.sin(state.clock.elapsedTime * 2.1) * 0.045;
    if (meshRef.current) {
      meshRef.current.scale.setScalar(breatheScale);
    }
    if (haloRef.current) {
      haloRef.current.scale.setScalar(breatheScale * 1.32);
      const haloMat = haloRef.current.material as THREE.MeshBasicMaterial;
      haloMat.color.lerp(target.light, lerpFactor);
    }
  });

  return (
    <group position={position}>
      {/* Soft outer glow halo */}
      <mesh ref={haloRef}>
        <sphereGeometry args={[radius * 1.16, 28, 28]} />
        <meshBasicMaterial
          color="#A8E6CF"
          transparent
          opacity={0.22}
          depthWrite={false}
        />
      </mesh>

      {/* Fresnel glass-like core orb */}
      <mesh ref={meshRef}>
        <sphereGeometry args={[radius, 40, 40]} />
        <shaderMaterial
          vertexShader={VERTEX_SHADER}
          fragmentShader={FRAGMENT_SHADER}
          uniforms={uniforms}
          transparent
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}
