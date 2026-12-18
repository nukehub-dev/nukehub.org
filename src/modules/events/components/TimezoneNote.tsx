import { Globe } from "lucide-react";
import { getUserTimezone } from "@modules/events/lib/eventDates";

export function TimezoneNote() {
  const timezone = getUserTimezone();

  return (
    <div className="flex items-center gap-2 text-sm text-muted-foreground">
      <Globe size={13} className="shrink-0" />
      <span>
        Event times are shown in your local timezone{" "}
        <span className="font-medium text-foreground">({timezone})</span>
      </span>
    </div>
  );
}
