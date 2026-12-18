import { useEffect, useRef } from "react";
import { formatHex } from "culori";
import { usePrefersReducedMotion } from "@lib/usePrefersReducedMotion";
import { watchPrimaryColor } from "@lib/themeColors";
import { useCanvasVisibility } from "./useCanvasVisibility";
import { drawGlobe, drawHorizon } from "./motionScenes";

const scenes = {
  institutions: drawGlobe,
  cta: drawHorizon,
};

export function MotionCanvas({ section }: { section: keyof typeof scenes }) {
  const id = section + "-canvas-anchor";
  const visible = useCanvasVisibility(id, { rootMargin: "-57px 0px 0px" });
  const canvas = useRef<HTMLCanvasElement>(null);
  const time = useRef(0);
  const reduced = usePrefersReducedMotion();
  const draw = scenes[section];

  useEffect(() => {
    const element = canvas.current;
    const ctx = element?.getContext("2d");
    if (!visible || !element || !ctx) return;
    let frame = 0;
    let last = 0;
    let ink: string;
    let light: boolean;

    function render() {
      if (!element || !ctx) return;
      const { width, height, top } = element.getBoundingClientRect();
      if (!width || !height) return;
      const dpr = Math.min(2, window.devicePixelRatio);
      const w = Math.round(width * dpr);
      const h = Math.round(height * dpr);
      if (element.width !== w || element.height !== h) {
        element.width = w;
        element.height = h;
      }
      ctx.save();
      ctx.scale(w / width, h / height);
      ctx.clearRect(0, 0, width, height);
      draw({
        ctx,
        width,
        height,
        ink,
        light,
        time: time.current,
        progress: reduced ? 0 : Math.max(0, top / window.innerHeight),
      });
      ctx.restore();
    }

    // Redraw on theme and layout changes even with reduced motion.
    const unsubscribe = watchPrimaryColor((primary) => {
      light = document.documentElement.dataset.theme !== "dark";
      ink = formatHex(getComputedStyle(element).color) ?? primary;
      render();
    });
    const resize = new ResizeObserver(render);
    resize.observe(element);

    function animate(now: number) {
      if (now - last >= 32) {
        if (last) time.current += Math.min(0.05, (now - last) / 1000);
        last = now;
        render();
      }
      frame = requestAnimationFrame(animate);
    }
    if (!reduced) frame = requestAnimationFrame(animate);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      unsubscribe();
    };
  }, [draw, visible, reduced]);

  return (
    <canvas
      id={id}
      aria-hidden="true"
      ref={canvas}
      className="pointer-events-none absolute inset-0 size-full text-primary dark:text-[color-mix(in_oklch,var(--primary),white_34%)]"
    />
  );
}
