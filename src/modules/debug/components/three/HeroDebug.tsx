import { lazy, useState } from "react";
import { DebugCanvasShell } from "../DebugCanvasShell";
import type { Reactor } from "@modules/home/components/three/ReactorCanvas";

const ReactorScene = lazy(
  () => import("@modules/home/components/three/ReactorScene"),
);

export function HeroDebug() {
  const [model, setModel] = useState<Reactor>("pwr");
  return (
    <DebugCanvasShell
      hud={<p>Left drag to rotate, right drag to pan, scroll to zoom</p>}
    >
      <ReactorScene model={model} orbitControls />
      <div className="absolute top-6 left-6 flex gap-2">
        {(["pwr", "tokamak", "w7x"] as const).map((id) => (
          <button
            type="button"
            key={id}
            aria-pressed={model === id}
            className="rounded border bg-background px-3 py-2 uppercase aria-pressed:text-primary"
            onClick={() => setModel(id)}
          >
            {id}
          </button>
        ))}
      </div>
    </DebugCanvasShell>
  );
}
