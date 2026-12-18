"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { Tooltip } from "@components/ui/Tooltip";

interface FrameData {
  fps: number;
  frameTime: number;
  timestamp: number;
}

const STORAGE_KEY = "perf-monitor-state";

interface MonitorState {
  x: number;
  y: number;
  w: number;
  h: number;
  minimized: boolean;
}

function loadState(): MonitorState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    /* noop */
  }
  return { x: 16, y: 16, w: 300, h: 420, minimized: false };
}

function saveState(s: MonitorState) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(s));
  } catch {
    /* noop */
  }
}

function usePanelHandle(adjust: (dx: number, dy: number) => void) {
  const drag = useRef<{ x: number; y: number; pointerId: number } | null>(null);
  return {
    onPointerDown(event: React.PointerEvent<HTMLButtonElement>) {
      if (!event.isPrimary || event.button !== 0) return;
      event.currentTarget.setPointerCapture(event.pointerId);
      drag.current = {
        x: event.clientX,
        y: event.clientY,
        pointerId: event.pointerId,
      };
    },
    onPointerMove(event: React.PointerEvent<HTMLButtonElement>) {
      const point = drag.current;
      if (!point || point.pointerId !== event.pointerId) return;
      adjust(event.clientX - point.x, event.clientY - point.y);
      point.x = event.clientX;
      point.y = event.clientY;
    },
    onLostPointerCapture() {
      drag.current = null;
    },
    onKeyDown(event: React.KeyboardEvent<HTMLButtonElement>) {
      const step = event.shiftKey ? 1 : 10;
      const dx =
        event.key === "ArrowRight"
          ? step
          : event.key === "ArrowLeft"
            ? -step
            : 0;
      const dy =
        event.key === "ArrowDown" ? step : event.key === "ArrowUp" ? -step : 0;
      if (!dx && !dy) return;
      event.preventDefault();
      adjust(dx, dy);
    },
  };
}

export function PerformanceMonitor() {
  const [isVisible, setIsVisible] = useState(false);
  const [fps, setFps] = useState(0);
  const [avgFps, setAvgFps] = useState(0);
  const [frameTime, setFrameTime] = useState(0);
  const [memory, setMemory] = useState<number | null>(null);
  const [domNodes, setDomNodes] = useState(0);
  const [layoutShifts, setLayoutShifts] = useState(0);
  const [webVitals, setWebVitals] = useState<{
    lcp?: number;
    fcp?: number;
    ttfb?: number;
  }>({});

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const frameHistoryRef = useRef<FrameData[]>([]);
  const rafRef = useRef<number>(0);
  const lastTimeRef = useRef<number>(0);
  const frameCountRef = useRef<number>(0);
  const lastFpsUpdateRef = useRef<number>(0);
  const layoutShiftsRef = useRef(0);

  const [initialState] = useState(loadState);
  const stateRef = useRef<MonitorState>(initialState);
  const [pos, setPos] = useState({
    x: initialState.x,
    y: initialState.y,
  });
  const [size, setSize] = useState({
    w: initialState.w,
    h: initialState.h,
  });
  const [minimized, setMinimized] = useState(initialState.minimized);

  const moveHandle = useRef<HTMLButtonElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);
  useEffect(() => {
    stateRef.current = {
      ...stateRef.current,
      x: pos.x,
      y: pos.y,
      w: size.w,
      h: size.h,
      minimized,
    };
    saveState(stateRef.current);
  }, [pos, size, minimized]);

  // FPS tracking
  useEffect(() => {
    if (!isVisible) return;
    lastTimeRef.current = 0;
    frameCountRef.current = 0;
    const loop = (timestamp: number) => {
      if (lastTimeRef.current === 0) {
        lastTimeRef.current = timestamp;
        lastFpsUpdateRef.current = timestamp;
      }

      const delta = timestamp - lastTimeRef.current;
      lastTimeRef.current = timestamp;
      frameCountRef.current++;

      const elapsed = timestamp - lastFpsUpdateRef.current;
      if (elapsed >= 500) {
        const currentFps = Math.round((frameCountRef.current * 1000) / elapsed);
        const currentFrameTime = Math.round(delta * 10) / 10;

        setFps(currentFps);
        setFrameTime(currentFrameTime);

        frameHistoryRef.current.push({
          fps: currentFps,
          frameTime: currentFrameTime,
          timestamp,
        });
        if (frameHistoryRef.current.length > 120)
          frameHistoryRef.current.shift();

        const recent = frameHistoryRef.current.slice(-20);
        const avg = Math.round(
          recent.reduce((sum, f) => sum + f.fps, 0) / recent.length,
        );
        setAvgFps(avg);

        frameCountRef.current = 0;
        lastFpsUpdateRef.current = timestamp;

        const { memory } = performance as Performance & {
          memory?: { usedJSHeapSize: number };
        };
        if (memory) setMemory(Math.round(memory.usedJSHeapSize / 1048576));
        setDomNodes(document.querySelectorAll("*").length);
        setLayoutShifts(layoutShiftsRef.current);
      }
      rafRef.current = requestAnimationFrame(loop);
    };
    rafRef.current = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafRef.current);
  }, [isVisible]);

  // Sparkline
  useEffect(() => {
    if (!isVisible || minimized) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;

    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, width, height);

    const history = frameHistoryRef.current;
    if (history.length < 2) return;

    const maxFps = 75;
    const step = width / (history.length - 1);

    // Background grid
    ctx.strokeStyle = "rgba(148, 163, 184, 0.08)";
    ctx.lineWidth = 1;
    [0.25, 0.5, 0.75].forEach((p) => {
      const y = height * p;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    });

    // FPS area fill
    ctx.beginPath();
    history.forEach((frame, i) => {
      const x = i * step;
      const y = height - (Math.min(frame.fps, maxFps) / maxFps) * height;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.lineTo(width, height);
    ctx.lineTo(0, height);
    ctx.closePath();
    const grad = ctx.createLinearGradient(0, 0, 0, height);
    grad.addColorStop(0, "rgba(34, 197, 94, 0.18)");
    grad.addColorStop(1, "rgba(34, 197, 94, 0.01)");
    ctx.fillStyle = grad;
    ctx.fill();

    // FPS line
    ctx.beginPath();
    ctx.strokeStyle = "#4ade80";
    ctx.lineWidth = 1.5;
    ctx.lineJoin = "round";
    history.forEach((frame, i) => {
      const x = i * step;
      const y = height - (Math.min(frame.fps, maxFps) / maxFps) * height;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.stroke();

    // 60 FPS line
    const y60 = height - (60 / maxFps) * height;
    ctx.strokeStyle = "rgba(148, 163, 184, 0.35)";
    ctx.setLineDash([4, 4]);
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, y60);
    ctx.lineTo(width, y60);
    ctx.stroke();
    ctx.setLineDash([]);

    // 60 label
    ctx.fillStyle = "rgba(148, 163, 184, 0.5)";
    ctx.font = "9px monospace";
    ctx.textAlign = "right";
    ctx.fillText("60", width - 4, y60 - 3);
  }, [isVisible, minimized, fps, size.w, size.h]);

  // Layout Shift Observer
  useEffect(() => {
    if (!("PerformanceObserver" in window)) return;
    let observer: PerformanceObserver;
    try {
      observer = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          if ("hadRecentInput" in entry && entry.hadRecentInput) continue;
          if ("value" in entry && typeof entry.value === "number")
            layoutShiftsRef.current += entry.value;
        }
      });
      observer.observe({ type: "layout-shift", buffered: true });
    } catch {
      /* unsupported */
    }
    return () => observer?.disconnect();
  }, []);

  // Keyboard shortcut
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.altKey && (e.key === "p" || e.key === "P")) {
        e.preventDefault();
        if (!isVisible && document.activeElement instanceof HTMLElement)
          previousFocus.current = document.activeElement;
        setIsVisible((v) => !v);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isVisible]);

  useEffect(() => {
    if (!isVisible) return;
    moveHandle.current?.focus({ preventScroll: true });
    const previous = previousFocus.current;
    return () => previous?.focus({ preventScroll: true });
  }, [isVisible]);

  // Web Vitals
  useEffect(() => {
    const gather = () => {
      const nav = performance.getEntriesByType("navigation")[0] as
        PerformanceNavigationTiming | undefined;
      const paint = performance.getEntriesByType("paint");
      const lcpEntry = performance
        .getEntriesByType("largest-contentful-paint")
        .pop() as PerformanceEntry | undefined;
      setWebVitals({
        ttfb: nav ? Math.round(nav.responseStart) : undefined,
        fcp: paint.find((p) => p.name === "first-contentful-paint")
          ? Math.round(
              paint.find((p) => p.name === "first-contentful-paint")!.startTime,
            )
          : undefined,
        lcp: lcpEntry ? Math.round(lcpEntry.startTime) : undefined,
      });
    };
    const t = setTimeout(gather, 2000);
    return () => clearTimeout(t);
  }, []);

  // Both handles share the same bounds for pointer and keyboard movement.
  const adjust = (action: "move" | "resize", dx: number, dy: number) => {
    const width = window.innerWidth;
    const height = window.innerHeight;
    if (action === "move") {
      setPos(({ x, y }) => ({
        x: Math.max(0, Math.min(width - size.w, x + dx)),
        y: Math.max(0, Math.min(height - (minimized ? 44 : size.h), y + dy)),
      }));
    } else {
      setSize(({ w, h }) => ({
        w: Math.max(240, Math.min(width - pos.x, w + dx)),
        h: Math.max(160, Math.min(height - pos.y, h + dy)),
      }));
    }
  };

  const moveProps = usePanelHandle((dx, dy) => adjust("move", dx, dy));
  const resizeProps = usePanelHandle((dx, dy) => adjust("resize", dx, dy));

  const getFpsColor = useCallback((value: number) => {
    if (value >= 55) return "text-emerald-400";
    if (value >= 30) return "text-amber-400";
    return "text-rose-400";
  }, []);

  const getStatusDot = (value: number, good: number, warn: number) => {
    const color =
      value <= good
        ? "bg-emerald-400"
        : value <= warn
          ? "bg-amber-400"
          : "bg-rose-400";
    return (
      <span
        className={`inline-block w-1.5 h-1.5 rounded-full ${color} ml-1.5 shadow-[0_0_6px_currentColor]`}
      />
    );
  };

  if (!isVisible) return null;

  return (
    <div
      role="region"
      aria-label="Performance monitor"
      className="fixed z-[9999] rounded-xl border border-white/[0.08] bg-[#0a0a0a]/90 backdrop-blur-xl text-slate-200 shadow-[0_8px_32px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.06)] font-mono text-[11px] flex flex-col overflow-hidden"
      style={{
        left: pos.x,
        top: pos.y,
        width: size.w,
        height: minimized ? "auto" : size.h,
        minWidth: 240,
        minHeight: minimized ? undefined : 160,
      }}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-3.5 py-2.5 border-b border-white/[0.06] shrink-0 bg-white/[0.02]">
        <button
          type="button"
          ref={moveHandle}
          aria-label="Move performance monitor with arrow keys or drag"
          {...moveProps}
          className="flex flex-1 touch-none cursor-grab items-center gap-2 active:cursor-grabbing"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-40" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
          </span>
          <span className="font-semibold tracking-wider text-slate-300 text-[10px] uppercase select-none">
            Perf Monitor
          </span>
        </button>
        <div className="flex items-center gap-0.5">
          <Tooltip content={minimized ? "Expand" : "Minimize"}>
            <button
              onClick={() => setMinimized((m) => !m)}
              className="text-slate-500 hover:text-slate-200 transition-colors h-6 w-6 flex items-center justify-center rounded-md hover:bg-white/5"
              aria-label={minimized ? "Expand" : "Minimize"}
            >
              {minimized ? (
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="3" y="3" width="18" height="18" rx="2" />
                  <path d="M8 12h8" />
                </svg>
              ) : (
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12h14" />
                </svg>
              )}
            </button>
          </Tooltip>
          <Tooltip content="Close">
            <button
              onClick={() => setIsVisible(false)}
              className="text-slate-500 hover:text-slate-200 transition-colors h-6 w-6 flex items-center justify-center rounded-md hover:bg-white/5"
              aria-label="Close"
            >
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            </button>
          </Tooltip>
        </div>
      </div>

      {/* Body */}
      {!minimized && (
        <div className="px-3.5 py-3 space-y-2.5 overflow-y-auto flex-1">
          {/* Big FPS */}
          <div className="flex items-end justify-between">
            <div>
              <div className="text-[9px] uppercase tracking-widest text-slate-500 mb-0.5">
                FPS
              </div>
              <div
                className={`text-3xl font-bold tabular-nums leading-none ${getFpsColor(fps)}`}
              >
                {fps}
              </div>
            </div>
            <div className="text-right">
              <div className="text-[9px] uppercase tracking-widest text-slate-500 mb-0.5">
                Avg
              </div>
              <div className="text-sm font-semibold tabular-nums text-slate-300">
                {avgFps}
              </div>
            </div>
          </div>

          {/* Sparkline */}
          <div className="rounded-lg bg-white/[0.03] border border-white/[0.04] p-2">
            <canvas
              ref={canvasRef}
              className="w-full"
              style={{ height: Math.max(48, size.h * 0.16) }}
            />
          </div>

          {/* Metrics grid */}
          <div className="space-y-1.5">
            <MetricRow
              label="Frame"
              value={`${frameTime.toFixed(1)} ms`}
              dot={getStatusDot(frameTime, 16.7, 33)}
            />
            {memory !== null && (
              <MetricRow label="Memory" value={`${memory} MB`} />
            )}
            <MetricRow label="DOM Nodes" value={domNodes.toLocaleString()} />
            <MetricRow
              label="CLS"
              value={layoutShifts.toFixed(4)}
              dot={getStatusDot(layoutShifts, 0.05, 0.1)}
            />
          </div>

          {/* Web Vitals */}
          {(webVitals.ttfb !== undefined ||
            webVitals.fcp !== undefined ||
            webVitals.lcp !== undefined) && (
            <div className="pt-2 border-t border-white/[0.06] space-y-1.5">
              <div className="text-[9px] uppercase tracking-widest text-slate-500 font-semibold">
                Web Vitals
              </div>
              {webVitals.ttfb !== undefined && (
                <MetricRow label="TTFB" value={`${webVitals.ttfb} ms`} />
              )}
              {webVitals.fcp !== undefined && (
                <MetricRow label="FCP" value={`${webVitals.fcp} ms`} />
              )}
              {webVitals.lcp !== undefined && (
                <MetricRow label="LCP" value={`${webVitals.lcp} ms`} />
              )}
            </div>
          )}
        </div>
      )}

      {/* Resize handle */}
      {!minimized && (
        <Tooltip content="Resize">
          <button
            type="button"
            aria-label="Resize performance monitor with arrow keys or drag"
            className="absolute bottom-0 right-0 w-8 h-8 touch-none cursor-nwse-resize group focus-visible:outline-offset-[-3px]"
            {...resizeProps}
          >
            {/* Visible resize grip */}
            <svg
              width="14"
              height="14"
              viewBox="0 0 14 14"
              className="absolute bottom-1.5 right-1.5 text-slate-600 group-hover:text-slate-300 transition-colors"
              fill="currentColor"
            >
              <path d="M11 11h2v2h-2zM7 11h2v2H7zM11 7h2v2h-2z" opacity="0.6" />
            </svg>
          </button>
        </Tooltip>
      )}
    </div>
  );
}

function MetricRow({
  label,
  value,
  dot,
}: {
  label: string;
  value: string;
  dot?: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-between py-0.5">
      <span className="text-slate-500">{label}</span>
      <div className="flex items-center">
        <span className="tabular-nums text-slate-300 font-medium">{value}</span>
        {dot}
      </div>
    </div>
  );
}
