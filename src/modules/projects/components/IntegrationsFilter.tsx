import { ArrowUpRight } from "lucide-react";
import { useState, useMemo } from "react";
import { SearchInput } from "@components/ui/SearchInput";

interface Integration {
  name: string;
  description: string;
  url: string;
  category: string;
}

interface IntegrationsFilterProps {
  integrations: Integration[];
}

export function IntegrationsFilter({ integrations }: IntegrationsFilterProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  // Get categories with counts
  const categories = useMemo(() => {
    const counts = integrations.reduce<Record<string, number>>((acc, item) => {
      acc[item.category] = (acc[item.category] || 0) + 1;
      return acc;
    }, {});
    return Object.entries(counts)
      .sort((a, b) => b[1] - a[1])
      .map(([name, count]) => ({ name, count }));
  }, [integrations]);

  // Filter integrations
  const filtered = useMemo(() => {
    return integrations.filter((item) => {
      const matchesSearch =
        !searchQuery ||
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesCategory =
        !activeCategory || item.category === activeCategory;

      return matchesSearch && matchesCategory;
    });
  }, [integrations, searchQuery, activeCategory]);
  return (
    <section id="integrations" className="page-section mt-14">
      <h2 className="section-title mb-8">Integrations</h2>
      <div className="mb-8 flex flex-wrap items-center gap-3">
        <SearchInput
          aria-label="Search integrations"
          className="w-full sm:w-72"
          placeholder="Search integrations"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          onClear={() => setSearchQuery("")}
        />
        <select
          aria-label="Filter by category"
          className="rounded-lg border border-border bg-background px-3 py-2 text-sm"
          value={activeCategory ?? ""}
          onChange={(e) => setActiveCategory(e.target.value || null)}
        >
          <option value="">All categories</option>
          {categories.map((c) => (
            <option key={c.name} value={c.name}>
              {c.name} ({c.count})
            </option>
          ))}
        </select>
        {(searchQuery || activeCategory) && (
          <button
            className="text-sm underline underline-offset-4"
            onClick={() => {
              setSearchQuery("");
              setActiveCategory(null);
            }}
          >
            Clear filters
          </button>
        )}
        <span role="status" className="ml-auto text-sm text-muted-foreground">
          {filtered.length} of {integrations.length} integrations
        </span>
      </div>
      {!filtered.length && (
        <p className="py-12 text-center">
          No matching integrations. Try a different search or filter.
        </p>
      )}
      <ul>
        {filtered.map((item) => (
          <li key={item.name} className="page-rule">
            <a
              className="group grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-2 py-5 transition-colors hover:bg-foreground/[.025] md:grid-cols-[1fr_1fr_3fr_auto]"
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="page-label col-span-2 md:col-span-1">
                {item.category}
              </span>
              <h3 className="text-xl font-semibold tracking-tight group-hover:underline">
                {item.name}
              </h3>
              <p className="col-span-2 text-sm leading-relaxed text-muted-foreground md:col-span-1">
                {item.description}
              </p>
              <ArrowUpRight
                className="col-start-2 row-start-2 md:col-auto md:row-auto"
                size={18}
              />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
