import * as React from "react";
import { EventCalendar } from "./EventCalendar";
import { UpcomingHighlight } from "./UpcomingHighlight";
import { EventList } from "./EventList";
import { EventDetailModal } from "./EventDetailModal";
import { TimezoneNote } from "./TimezoneNote";
import type { CalendarEvent } from "@modules/events/types";

interface EventsContainerProps {
  events: CalendarEvent[];
}

export function EventsContainer({ events }: EventsContainerProps) {
  const [selectedEvent, setSelectedEvent] =
    React.useState<CalendarEvent | null>(null);

  return (
    <div className="space-y-8">
      <TimezoneNote />

      {/* Next Up — top 3 upcoming events */}
      <UpcomingHighlight events={events} onEventClick={setSelectedEvent} />

      {/* Calendar */}
      <div className="rounded-lg border border-foreground/15 overflow-hidden">
        <EventCalendar events={events} onEventClick={setSelectedEvent} />
      </div>

      {/* Event List — tabbed with pagination */}
      <EventList events={events} onEventClick={setSelectedEvent} />

      {/* Shared detail modal */}
      <EventDetailModal
        event={selectedEvent}
        onClose={() => setSelectedEvent(null)}
      />
    </div>
  );
}
