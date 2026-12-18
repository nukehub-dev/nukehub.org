import { useState } from "react";
import { CircleDot, Clock, CheckCircle2, PauseCircle } from "lucide-react";
export interface RoadmapItem {
  id: string;
  title: string;
  description?: string;
  status: "planned" | "in-progress" | "shipped" | "parked";
  targetQuarter?: string;
  relatedProject?: string;
  ghIssueUrl?: string;
  body?: string;
}

interface RoadmapBoardProps {
  items: RoadmapItem[];
}

const statuses = [
  ["in-progress", "In progress", CircleDot],
  ["planned", "Planned", Clock],
  ["shipped", "Shipped", CheckCircle2],
  ["parked", "Parked", PauseCircle],
] as const;
export function RoadmapBoard({ items }: RoadmapBoardProps) {
  const [filter, setFilter] = useState<string>("all");
  const groups = statuses
    .map(([status, label, Icon]) => ({
      status,
      label,
      Icon,
      rows: items.filter((item) => item.status === status),
    }))
    .filter((group) => group.rows.length);
  return (
    <>
      <div
        role="group"
        aria-label="Filter by status"
        className="flex flex-wrap gap-x-6 gap-y-2"
      >
        {[{ status: "all", label: "All", rows: items }, ...groups].map(
          ({ status, label, rows }) => (
            <button
              className="border-b-2 border-transparent py-2 text-sm font-medium text-muted-foreground hover:text-foreground aria-pressed:border-primary aria-pressed:text-foreground"
              key={status}
              aria-pressed={filter === status}
              onClick={() => setFilter(status)}
            >
              {label}{" "}
              <span className="ml-1 font-mono text-xs">{rows.length}</span>
            </button>
          ),
        )}
      </div>
      {groups
        .filter((group) => filter === "all" || filter === group.status)
        .map(({ status, label, Icon, rows }) => (
          <section
            className="page-rule mt-8 grid items-start gap-6 pt-8 md:grid-cols-[1fr_2.7fr]"
            key={status}
          >
            <h2 className="flex items-center gap-3 text-2xl font-semibold tracking-tight md:sticky md:top-24">
              <Icon className="text-primary" size={22} />
              {label}
            </h2>
            <div className="divide-y divide-foreground/10">
              {rows.map((item) => (
                <article
                  className="grid gap-2 py-6 first:pt-0 sm:grid-cols-[6rem_1fr]"
                  key={item.id}
                >
                  <p className="page-label mt-1.5">{item.targetQuarter}</p>
                  <div>
                    <h3 className="text-xl font-semibold tracking-tight">
                      {item.title}
                    </h3>
                    {item.relatedProject && (
                      <p className="mt-1 text-sm text-muted-foreground">
                        {item.relatedProject}
                      </p>
                    )}
                    <p className="mt-3 max-w-prose leading-relaxed text-muted-foreground">
                      {item.description}
                    </p>
                    {item.ghIssueUrl && (
                      <a
                        className="mt-4 inline-flex text-sm font-medium hover:underline"
                        href={item.ghIssueUrl}
                      >
                        GitHub issue ↗
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </section>
        ))}
      {!items.length && <p>No roadmap items yet.</p>}
    </>
  );
}
