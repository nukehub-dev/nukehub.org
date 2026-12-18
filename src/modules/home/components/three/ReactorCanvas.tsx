import { lazy, Suspense, useRef, useState } from "react";
import { useScroll } from "framer-motion";
import { Pause, Play } from "lucide-react";
import { ErrorBoundary } from "@components/shared/ErrorBoundary";
import { useWebGL } from "@lib/useWebGL";
import { usePrefersReducedMotion } from "@lib/usePrefersReducedMotion";
import { useCanvasVisibility, useDelayedUnmount } from "./useCanvasVisibility";

const ReactorScene = lazy(() => import("./ReactorScene"));

const figures = {
  tokamak: ["01", "Tokamak"],
  pwr: ["02", "Pressurized water reactor"],
  w7x: ["03", "W7-X stellarator"],
};

export type Reactor = keyof typeof figures;

// Keep the transparent render's luminance. Mask the accent layer with the
// same alpha channel so there is no rectangular tint around the cutaway.
function Poster({ model }: { model: Reactor }) {
  const src = `/assets/models/${model}.webp`;
  return (
    <div aria-hidden="true" className="absolute inset-0 isolate">
      <img
        alt=""
        src={src}
        loading={model === "tokamak" ? "eager" : "lazy"}
        className={`absolute inset-0 size-full grayscale ${model === "w7x" ? "brightness-85" : "dark:brightness-90"}`}
      />
      <div
        className="absolute inset-0 bg-primary opacity-55 mix-blend-color"
        style={{ maskImage: `url(${src})`, maskSize: "100% 100%" }}
      />
    </div>
  );
}

export function ReactorCanvas({ model, id }: { model: Reactor; id: string }) {
  const stage = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: stage,
    offset: ["start end", "end start"],
  });
  const reduced = usePrefersReducedMotion();
  const webgl = useWebGL();
  const visible = useCanvasVisibility(id, { rootMargin: "0px" });
  const mounted = useDelayedUnmount(visible);
  const [paused, setPaused] = useState(false);
  const [ready, setReady] = useState(false);
  const [entered, setEntered] = useState(false);
  const live = mounted && webgl && !reduced;
  if (!live && ready) setReady(false);

  const [number, label] = figures[model];
  const poster = <Poster model={model} />;
  return (
    <figure className="relative isolate">
      <div id={id} ref={stage} className="relative aspect-[7/6] w-full">
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute -inset-1/4 -z-10 bg-radial from-primary/25 via-primary/10 to-transparent to-65% ${model === "w7x" ? "opacity-50" : ""}`}
        />
        <svg
          aria-hidden="true"
          viewBox="0 0 600 600"
          fill="none"
          stroke="currentColor"
          className="pointer-events-none absolute top-1/2 left-1/2 -z-10 w-[108%] -translate-1/2 text-primary/35"
        >
          <circle cx="300" cy="300" r="272" strokeWidth=".45" />
          <circle
            cx="300"
            cy="300"
            r="263"
            strokeWidth="5"
            strokeDasharray=".6 6.285"
          />
          <circle
            cx="300"
            cy="300"
            r="244"
            strokeWidth=".5"
            strokeDasharray="230 75"
          />
          <path d="M300 10v35m0 510v35M10 300h35m510 0h35M89 89l22 22m378 378 22 22M89 511l22-22m378-378 22-22" />
        </svg>
        {live ? (
          <ErrorBoundary fallback={poster}>
            <Suspense fallback={poster}>
              <div
                className={
                  ready
                    ? "absolute inset-0 opacity-0 transition-opacity duration-300"
                    : "absolute inset-0"
                }
              >
                {poster}
              </div>
              <div
                aria-hidden="true"
                className={
                  ready
                    ? "absolute inset-0 opacity-100 transition-opacity duration-500"
                    : "absolute inset-0 opacity-0"
                }
                style={{
                  maskImage: entered
                    ? undefined
                    : "radial-gradient(ellipse 52% 52% at center, black 89%, transparent 96%)",
                }}
              >
                <ReactorScene
                  model={model}
                  paused={paused || !visible}
                  scroll={scrollYProgress}
                  intro={!entered}
                  onReady={() => setReady(true)}
                  onEntered={() => setEntered(true)}
                />
              </div>
            </Suspense>
          </ErrorBoundary>
        ) : (
          poster
        )}
      </div>
      <figcaption className="relative mx-auto flex min-h-11 w-fit items-center justify-center gap-2 rounded-full bg-background/80 px-3 font-mono text-[10px] tracking-wider uppercase text-muted-foreground sm:gap-3 sm:text-xs">
        <span className="text-primary">Fig. {number}</span>{" "}
        <span className="h-px w-4 sm:w-7 bg-primary/60" />
        {label}
        {ready && (
          <button
            type="button"
            onClick={() => setPaused(!paused)}
            className="grid size-10 place-items-center rounded-full border border-foreground/15 bg-background/60 text-foreground transition-colors hover:border-primary hover:text-primary"
            aria-label={`${paused ? "Play" : "Pause"} ${label} animation`}
          >
            {paused ? <Play size={14} /> : <Pause size={14} />}
          </button>
        )}
      </figcaption>
    </figure>
  );
}
