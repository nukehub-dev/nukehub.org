"use client";

import { useEffect, useRef, useState } from "react";

import { useCustomCursor } from "@lib/useCustomCursor";

const R = 0.5;

export function CustomCursor() {
  const enabled = useCustomCursor();
  return enabled ? <CursorOverlay /> : null;
}

function CursorOverlay() {
  const [hovering, setHovering] = useState(false);
  const [clicking, setClicking] = useState(false);
  const [inViewport, setInViewport] = useState(false);

  const cursorRef = useRef<HTMLDivElement>(null);
  const trailRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    let frame = 0;
    let tracking = false;
    let x = 0,
      y = 0,
      trailX = 0,
      trailY = 0,
      targetX = 0,
      targetY = 0;

    const step = () => {
      x += (targetX - x) * 0.35;
      y += (targetY - y) * 0.35;
      trailX += (x - trailX) * 0.08;
      trailY += (y - trailY) * 0.08;

      const moving =
        Math.abs(targetX - x) +
          Math.abs(targetY - y) +
          Math.abs(targetX - trailX) +
          Math.abs(targetY - trailY) >
        0.1;
      if (!moving) {
        x = trailX = targetX;
        y = trailY = targetY;
      }
      if (cursorRef.current)
        cursorRef.current.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      if (trailRef.current)
        trailRef.current.style.transform = `translate3d(${trailX}px, ${trailY}px, 0) translate(-50%, -50%)`;
      frame = moving ? requestAnimationFrame(step) : 0;
    };

    const moveCursor = (event: MouseEvent) => {
      targetX = event.clientX;
      targetY = event.clientY;
      if (!tracking) {
        tracking = true;
        x = trailX = targetX;
        y = trailY = targetY;
        setInViewport(true);
        document.body.classList.add("custom-cursor-active");
      }
      if (!frame) step();
    };

    const leave = () => {
      tracking = false;
      cancelAnimationFrame(frame);
      frame = 0;
      setInViewport(false);
      setClicking(false);
      document.body.classList.remove("custom-cursor-active");
    };

    window.addEventListener("mousemove", moveCursor, { signal });
    document.addEventListener(
      "mouseover",
      (event) => {
        setHovering(
          event.target instanceof Element &&
            !!event.target.closest(
              'a, button, [role="button"], input, textarea, select, [data-cursor-hover], .cursor-pointer',
            ),
        );
      },
      { signal },
    );
    window.addEventListener("mousedown", () => setClicking(true), { signal });
    window.addEventListener("mouseup", () => setClicking(false), { signal });
    document.documentElement.addEventListener("mouseleave", leave, { signal });
    window.addEventListener("blur", leave, { signal });
    return () => {
      controller.abort();
      cancelAnimationFrame(frame);
      document.body.classList.remove("custom-cursor-active");
    };
  }, []);

  const ringSize = hovering ? 144 : 104;
  const ringOpacity = !inViewport ? 0 : clicking ? 0.06 : 0.12;
  const glowSize = hovering ? 176 : 128;
  const glowOpacity = !inViewport ? 0 : clicking ? 0.25 : hovering ? 0.55 : 0.4;
  const glassSize = hovering ? 96 : 64;
  const glassOpacity = !inViewport ? 0 : clicking ? 0.5 : 0.9;
  const innerSize = hovering ? 40 : 28;
  const innerOpacity = !inViewport ? 0 : clicking ? 0.5 : 0.85;
  const dotSize = !inViewport ? 0 : clicking ? 8 : hovering ? 4 : 8;

  return (
    <>
      <div
        ref={trailRef}
        aria-hidden="true"
        className="fixed top-0 left-0 pointer-events-none z-[9999]"
        style={{
          translate: "0 0",
          mixBlendMode: "difference",
          willChange: "transform",
        }}
      >
        <div
          style={{ transform: `scale(${R})`, transformOrigin: "center center" }}
        >
          <div
            className="rounded-full transition-all duration-300 ease-out"
            style={{
              border: "2px solid white",
              width: ringSize,
              height: ringSize,
              opacity: ringOpacity,
            }}
          />
        </div>
      </div>

      <div
        ref={cursorRef}
        aria-hidden="true"
        className="fixed top-0 left-0 pointer-events-none z-[10000]"
        style={{
          translate: "0 0",
          mixBlendMode: "difference",
          willChange: "transform",
        }}
      >
        <div
          style={{ transform: `scale(${R})`, transformOrigin: "center center" }}
        >
          <div
            className="rounded-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 transition-all duration-300 ease-out"
            style={{
              background:
                "radial-gradient(circle, rgba(255,255,255,0.22) 0%, transparent 70%)",
              width: glowSize,
              height: glowSize,
              opacity: glowOpacity,
            }}
          />
          <div
            className="rounded-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 transition-all duration-300 ease-out"
            style={{
              border: "3px solid rgba(255,255,255,0.9)",
              boxShadow:
                "0 0 0 2px rgba(255,255,255,0.12), " +
                "0 0 48px 6px rgba(255,255,255,0.15), " +
                "inset 0 0 24px rgba(255,255,255,0.08)",
              width: glassSize,
              height: glassSize,
              opacity: glassOpacity,
            }}
          />
          <div
            className="rounded-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 transition-all duration-300 ease-out"
            style={{
              border: "2px solid rgba(255,255,255,0.55)",
              width: innerSize,
              height: innerSize,
              opacity: innerOpacity,
            }}
          />
          <div
            className="rounded-full bg-white absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 transition-all duration-300 ease-out"
            style={{
              boxShadow:
                "0 0 16px 6px rgba(255,255,255,0.55), " +
                "0 0 36px 14px rgba(255,255,255,0.28)",
              width: dotSize,
              height: dotSize,
            }}
          />
        </div>
      </div>
    </>
  );
}
