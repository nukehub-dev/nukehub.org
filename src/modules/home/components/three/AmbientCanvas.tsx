import { lazy, Suspense } from "react";
import { ErrorBoundary } from "@components/shared/ErrorBoundary";
import { usePrefersReducedMotion } from "@lib/usePrefersReducedMotion";
import { useWebGL } from "@lib/useWebGL";
import { useCanvasVisibility, useDelayedUnmount } from "./useCanvasVisibility";

const backgrounds = {
  blog: lazy(() =>
    import("./BlogScene").then((m) => ({ default: m.BlogScene })),
  ),
  testimonials: lazy(() =>
    import("./NebulaScene").then((m) => ({ default: m.NebulaScene })),
  ),
};

export function AmbientCanvas({
  section,
}: {
  section: keyof typeof backgrounds;
}) {
  const id = section + "-canvas-anchor";
  const visible = useCanvasVisibility(id, { rootMargin: "-6% 0px" });
  const mounted = useDelayedUnmount(visible);
  const webgl = useWebGL();
  const reduced = usePrefersReducedMotion();
  const Scene = backgrounds[section];

  // Keep the visibility anchor in the prerendered page, including when
  // hydration starts before WebGL detection or the motion preference changes.
  return (
    <div
      id={id}
      aria-hidden="true"
      className="absolute inset-0 overflow-hidden bg-radial from-primary/10 to-transparent to-70%"
    >
      {mounted && webgl && !reduced && (
        <ErrorBoundary fallback={<></>}>
          <Suspense fallback={null}>
            <div className="animate-fade-in absolute inset-0">
              <Scene isVisible={visible} />
            </div>
          </Suspense>
        </ErrorBoundary>
      )}
    </div>
  );
}
