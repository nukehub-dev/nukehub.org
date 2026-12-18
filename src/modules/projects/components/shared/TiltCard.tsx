"use client";

import { useState, type ReactNode } from "react";
import { usePrefersReducedMotion } from "@lib/usePrefersReducedMotion";

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  tiltAmount?: number;
}

export function TiltCard({
  children,
  className = "",
  tiltAmount = 8,
}: TiltCardProps) {
  const [transform, setTransform] = useState({ rotateX: 0, rotateY: 0 });
  const reducedMotion = usePrefersReducedMotion();

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || e.pointerType === "touch") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const rotateX = (y - 0.5) * -tiltAmount * 2;
    const rotateY = (x - 0.5) * tiltAmount * 2;
    setTransform({ rotateX, rotateY });
  };

  const handlePointerLeave = () => {
    setTransform({ rotateX: 0, rotateY: 0 });
  };

  return (
    <div
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={className}
      style={{
        perspective: "1200px",
        transformStyle: "preserve-3d",
      }}
    >
      <div
        className="transition-transform duration-200 ease-out"
        style={{
          transform: reducedMotion
            ? "none"
            : `rotateX(${transform.rotateX}deg) rotateY(${transform.rotateY}deg)`,
          transformStyle: "preserve-3d",
        }}
      >
        {children}
      </div>
    </div>
  );
}
