"use client";

import * as React from "react";
import { Canvas } from "@react-three/fiber";
import type { OrbStatus } from "@/components/ui";
import { OrbShaderMesh } from "./OrbShaderMesh";
import { PhoneChassis } from "./PhoneChassis";
import {
  CenterPhoneScreen,
  LeftPhoneScreen,
  RightPhoneScreen,
} from "./PhoneScreens";

export interface HeroPhoneCanvasProps {
  orbStatus: OrbStatus;
  isInView: boolean;
  onReady?: () => void;
}

/**
 * 2026 Bezel-Locked 3D Phone Cluster:
 * Keeps all typography and cards 100% locked inside brushed-titanium hardware frames
 * with smooth cursor-tracked 3D CSS perspective parallax, while rendering the live
 * WebGL GLSL Fresnel Orb inside the flagship center display aperture.
 */
export default function HeroPhoneCanvas({
  orbStatus,
  isInView,
  onReady,
}: HeroPhoneCanvasProps) {
  const readyFiredRef = React.useRef(false);
  const stageRef = React.useRef<HTMLDivElement>(null);
  const targetTiltRef = React.useRef({ x: 0, y: 0 });
  const currentTiltRef = React.useRef({ x: 0, y: 0 });

  React.useEffect(() => {
    let rafId = 0;

    const animateTilt = () => {
      const curr = currentTiltRef.current;
      const target = targetTiltRef.current;

      curr.x += (target.x - curr.x) * 0.09;
      curr.y += (target.y - curr.y) * 0.09;

      if (stageRef.current) {
        stageRef.current.style.transform = `perspective(1400px) rotateX(${curr.x.toFixed(
          3
        )}deg) rotateY(${curr.y.toFixed(3)}deg)`;
      }

      if (
        Math.abs(target.x - curr.x) > 0.01 ||
        Math.abs(target.y - curr.y) > 0.01
      ) {
        rafId = requestAnimationFrame(animateTilt);
      } else {
        rafId = 0;
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (!stageRef.current) return;
      const rect = stageRef.current.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;

      targetTiltRef.current = {
        x: Math.max(-4.5, Math.min(4.5, -ny * 4.5)),
        y: Math.max(-6, Math.min(6, nx * 6)),
      };

      if (!rafId) rafId = requestAnimationFrame(animateTilt);
    };

    const handlePointerLeave = () => {
      targetTiltRef.current = { x: 0, y: 0 };
      if (!rafId) rafId = requestAnimationFrame(animateTilt);
    };

    const node = stageRef.current;
    node?.addEventListener("pointermove", handlePointerMove, { passive: true });
    node?.addEventListener("pointerleave", handlePointerLeave, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      node?.removeEventListener("pointermove", handlePointerMove);
      node?.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, []);

  const orbCanvasSlot = (
    <Canvas
      className="h-full w-full"
      dpr={[1, 2]}
      frameloop={isInView ? "always" : "demand"}
      camera={{ position: [0, 0, 3.8], fov: 36 }}
      gl={{
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      }}
      onCreated={() => {
        if (!readyFiredRef.current) {
          readyFiredRef.current = true;
          onReady?.();
        }
      }}
    >
      <OrbShaderMesh status={orbStatus} position={[0, 0, 0]} radius={0.78} />
    </Canvas>
  );

  return (
    <div
      ref={stageRef}
      className="relative flex h-[456px] w-full max-w-[540px] items-center justify-center will-change-transform"
      style={{
        transformStyle: "preserve-3d",
        transform: "perspective(1400px) rotateX(0deg) rotateY(0deg)",
      }}
    >
      {/* Subtle grounded floor ambient shadow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-1 h-7 w-[390px] rounded-full"
        style={{
          backgroundImage:
            "radial-gradient(ellipse at center, rgba(11,27,58,0.18) 0%, transparent 70%)",
        }}
      />

      {/* Left fanned titanium device */}
      <div
        className="relative z-10 -mr-10 mt-10"
        style={{ transform: "translateZ(-28px)" }}
      >
        <div className="origin-bottom-right -rotate-[12deg] scale-[0.88] transition-transform duration-500">
          <PhoneChassis theme="light" size="hero-side">
            <LeftPhoneScreen />
          </PhoneChassis>
        </div>
      </div>

      {/* Center flagship titanium device with live WebGL Fresnel orb */}
      <div
        className="relative z-30 transition-transform duration-500"
        style={{ transform: "translateZ(36px)" }}
      >
        <PhoneChassis theme="dark" size="hero-center">
          <CenterPhoneScreen orbStatus={orbStatus} orbSlot={orbCanvasSlot} />
        </PhoneChassis>
      </div>

      {/* Right fanned titanium device */}
      <div
        className="relative z-20 -ml-10 mt-10"
        style={{ transform: "translateZ(-20px)" }}
      >
        <div className="origin-bottom-left rotate-[12deg] scale-[0.88] transition-transform duration-500">
          <PhoneChassis theme="light" size="hero-side">
            <RightPhoneScreen orbStatus={orbStatus} />
          </PhoneChassis>
        </div>
      </div>
    </div>
  );
}
