import { useEffect, useRef, useState } from "react";

interface Stat {
  label: string;
  value: string;
}

function ProductStat({ label, value }: Stat) {
  const ref = useRef<HTMLSpanElement>(null);
  const [count, setCount] = useState("0");
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let frame: number;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const number = parseInt(value, 10);
      const suffix = value.replace(/^\d+/, "");
      const start = performance.now();
      const duration = window.matchMedia("(prefers-reduced-motion: reduce)")
        .matches
        ? 0
        : 900;
      const animate = (time: number) => {
        const progress = duration
          ? Math.max(0, Math.min(1, (time - start) / duration))
          : 1;
        setCount(
          progress === 1
            ? value
            : Math.floor((1 - (1 - progress) ** 3) * number) + suffix,
        );
        if (progress < 1) frame = requestAnimationFrame(animate);
      };
      frame = requestAnimationFrame(animate);
    });
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);
  return (
    <div className="page-rule flex flex-col-reverse gap-2 py-5">
      <dt className="text-sm font-medium text-muted-foreground">{label}</dt>
      <dd className="text-4xl font-semibold tracking-tight tabular-nums">
        <span ref={ref}>{count}</span>
      </dd>
    </div>
  );
}
export function ProductStats({ stats }: { stats: Stat[] }) {
  return (
    <dl className="page-shell mb-12 grid grid-cols-2 gap-6 md:grid-cols-4">
      {stats.map((stat) => (
        <ProductStat key={stat.label} {...stat} />
      ))}
    </dl>
  );
}
