export interface ChangelogEntry {
  id: string;
  version: string;
  date: Date;
  summary?: string;
  highlights: string[];
  breaking: string[];
  project?: string;
  githubReleaseUrl?: string;
  body?: string;
}

interface ChangelogListProps {
  entries: ChangelogEntry[];
}

function formatDate(date: Date) {
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    timeZone: "UTC",
    month: "long",
    day: "numeric",
  }).format(date);
}

export function ChangelogList({ entries }: ChangelogListProps) {
  return (
    <>
      {entries.map((entry) => (
        <article
          key={entry.id}
          className="grid items-start gap-5 border-b border-foreground/15 py-10 first:pt-0 md:grid-cols-[1fr_2.5fr]"
        >
          <div className="md:sticky md:top-24">
            <time className="page-label" dateTime={entry.date.toISOString()}>
              {formatDate(entry.date)}
            </time>
            {entry.githubReleaseUrl && (
              <a
                className="mt-3 block text-sm font-medium hover:underline"
                href={entry.githubReleaseUrl}
              >
                Release on GitHub ↗
              </a>
            )}
          </div>
          <div className="min-w-0 max-w-prose wrap-anywhere">
            <h2 className="text-3xl font-semibold tracking-tighter sm:text-4xl">
              {entry.project}{" "}
              <span className="font-mono text-2xl">{entry.version}</span>
            </h2>
            {entry.summary && (
              <p className="mt-4 leading-relaxed">{entry.summary}</p>
            )}
            {entry.breaking.length > 0 && (
              <div className="mt-6 border-l-2 border-destructive pl-4">
                <h3 className="font-semibold">Breaking changes</h3>
                <ul>
                  {entry.breaking.map((change) => (
                    <li key={change}>{change}</li>
                  ))}
                </ul>
              </div>
            )}
            {entry.highlights.length > 0 && (
              <details className="mt-5" open={entry.highlights.length <= 5}>
                <summary className="cursor-pointer text-sm font-medium">
                  Highlights ({entry.highlights.length})
                </summary>
                <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-muted-foreground marker:text-primary">
                  {entry.highlights.map((change) => (
                    <li key={change}>{change}</li>
                  ))}
                </ul>
              </details>
            )}
          </div>
        </article>
      ))}
      {!entries.length && <p>No releases yet.</p>}
    </>
  );
}
