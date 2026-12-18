import * as React from "react";
import {
  formatEventDate,
  formatEventTime,
  getEventCategory,
} from "@modules/events/lib/eventDates";
import type { CalendarEvent } from "@modules/events/types";

// ============================================================================
// Upcoming Highlight
// ============================================================================

interface UpcomingHighlightProps {
  events: CalendarEvent[];
  onEventClick: (event: CalendarEvent) => void;
}

export function UpcomingHighlight({
  events,
  onEventClick,
}: UpcomingHighlightProps) {
  const upcoming = React.useMemo(() => {
    return events
      .filter((e) => getEventCategory(e.start) === "upcoming")
      .sort((a, b) => new Date(a.start).getTime() - new Date(b.start).getTime())
      .slice(0, 3);
  }, [events]);

  if (upcoming.length === 0) return null;

  return (
    <section>
      <h2 className="mb-4 text-2xl font-semibold tracking-tight">Next up</h2>
      {upcoming.map((event) => (
        <button
          key={event.id}
          onClick={() => onEventClick(event)}
          className="page-rule group grid w-full items-center gap-3 py-5 text-left md:grid-cols-[.8fr_2fr_auto]"
        >
          <time className="page-label leading-relaxed" dateTime={event.start}>
            {formatEventDate(event.start)} · {formatEventTime(event.start)}
          </time>
          <span>
            <span className="block text-xl font-medium">{event.title}</span>
            {event.venue && (
              <span className="mt-1 block text-sm text-muted-foreground">
                {event.venue}
              </span>
            )}
          </span>
          <span className="text-sm font-medium group-hover:underline">
            View details →
          </span>
        </button>
      ))}
    </section>
  );
}
